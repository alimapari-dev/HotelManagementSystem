import { test } from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import {
  analyzeFloorplanImage,
  generateSampleFloorplanPngs,
  optionalGeminiRefinement,
  parseLabelCandidate,
} from "../src/services/floorplanAnalyzer.js";
import { validateRoomPayload } from "../src/utils/validateRoom.js";

const suite = () =>
  sharp(
    Buffer.from(
      '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="330"><path d="M50 40H400V190H300V290H50Z" stroke="black" stroke-width="7" fill="none"/></svg>',
    ),
  )
    .png()
    .toBuffer();
function mockCloud(t, fetch) {
  for (const [key, value] of Object.entries({ GEMINI_API_KEY: "test-key", GEMINI_MODEL: "gemini-test" })) {
    const previous = process.env[key];
    process.env[key] = value;
    t.after(() => {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
    });
  }
  return t.mock.method(global, "fetch", fetch);
}
test("Offline OCR reads the two sample plans and flags the missing label without uploading", async (t) => {
  const fetch = mockCloud(t, () => {
    throw Error("unexpected call");
  });
  const pages = await generateSampleFloorplanPngs();
  for (const p of pages) {
    const r = await analyzeFloorplanImage(Buffer.from(p.dataUrl.split(",")[1], "base64"), { floor: p.floor });
    assert.deepEqual(r.warnings, []);
    assert.equal(r.analyzerUsed, "local-cv+ocr");
    assert.equal(r.uncertainCount, p.floor === 1 ? 1 : 0);
    const known = r.regions
      .filter((x) => !x.uncertain)
      .map((x) => x.name)
      .sort();
    assert.deepEqual(known, ["Corridor", ...[1, 2, 3, 4].map((n) => "Room " + (100 * p.floor + n))]);
    if (p.floor === 2) {
      const room = r.regions.find((x) => x.name === "Room 204");
      assert.equal(room.points.length, 6);
      assert.equal(room.walls.filter((w) => w.type === "door").length, 1);
    }
  }
  assert.equal(fetch.mock.callCount(), 0);
});
test("Transparent six-corner room has solid walls and ignores PDF text in its cutout", async () => {
  const {
    regions: [room],
  } = await analyzeFloorplanImage(await suite(), {
    pdfTextItems: [
      { text: "212", normX: 0.73, normY: 0.72 },
      { text: "204", normX: 0.4, normY: 0.38 },
    ],
  });
  assert.equal(room.source, "PDF text");
  assert.equal(room.name, "Room 204");
  assert.equal(room.points.length, 6);
  assert.ok(room.walls.every((w) => w.type !== "door"));
});
test("Cloud labels are validated, positioned and left for owner review", async (t) => {
  const good = { kind: "room", name: "204", normX: 0.4, normY: 0.38 };
  const call = mockCloud(t, async () =>
    Response.json({
      candidates: [
        {
          content: {
            parts: [
              {
                text: JSON.stringify({
                  labels: [
                    good,
                    { ...good, normX: 2 },
                    { ...good, normX: "0.3" },
                    { ...good, name: "read me" },
                    { ...good, kind: "corridor" },
                  ],
                }),
              },
            ],
          },
        },
      ],
    }),
  );
  const result = await analyzeFloorplanImage(await suite(), { useCloud: true });
  const [url, options] = call.mock.calls[0].arguments;
  assert.ok(!url.includes("test-key") && url.includes("gemini-test:generateContent"));
  assert.equal(options.headers["x-goog-api-key"], "test-key");
  assert.equal(JSON.parse(options.body).generationConfig.responseJsonSchema.type, "object");
  assert.equal(result.regions[0].name, "Room 204");
  assert.equal(result.regions[0].source, "Gemini suggestion");
  assert.equal(result.uncertainCount, 1);
});
test("Unavailable or malformed cloud results fall back to local detection", async (t) => {
  const call = mockCloud(t, async () => new Response("", { status: 503 }));
  const r = await analyzeFloorplanImage(await suite(), { useCloud: true });
  assert.equal(r.regions.length, 1);
  assert.match(r.warnings.join(" "), /Cloud labels unavailable/);
  call.mock.mockImplementation(async () =>
    Response.json({ candidates: [{ content: { parts: [{ text: "invalid" }] } }] }),
  );
  assert.equal(await optionalGeminiRefinement(await suite(), 1), null);
  call.mock.mockImplementation(() => {
    throw Error("timeout");
  });
  assert.equal(await optionalGeminiRefinement(await suite(), 1), null);
});

test("Precision analyzer handles dark blueprints, ignores interior furniture boxes, furnishes 3D interiors, and tags facade windows", async () => {
  // Navy blueprint background with light walls, interior bed box inside room 301, and exterior corridor door
  const blueprintSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="560">
    <rect width="880" height="560" fill="#0d1b2a"/>
    <g stroke="#f8fafc" stroke-width="8" fill="none">
      <rect x="60" y="60" width="760" height="440"/>
      <line x1="420" y1="60" x2="420" y2="250"/>
      <line x1="60" y1="250" x2="180" y2="250"/>
      <line x1="220" y1="250" x2="580" y2="250"/>
      <line x1="620" y1="250" x2="820" y2="250"/>
      <!-- Enclosed furniture rectangle inside Suite 301 (must not split the room) -->
      <rect x="95" y="105" width="75" height="90" stroke-width="4"/>
    </g>
    <g font-family="sans-serif" font-weight="bold" fill="#f8fafc" text-anchor="middle">
      <text x="275" y="170" font-size="30">SUITE 301</text>
      <text x="640" y="170" font-size="30">302</text>
      <text x="440" y="385" font-size="30">CORRIDOR</text>
    </g>
  </svg>`;
  const png = await sharp(Buffer.from(blueprintSvg)).png().toBuffer();
  const analyzed = await analyzeFloorplanImage(png, { floor: 3, autoFurnish: true });
  assert.equal(analyzed.regions.length, 3, "Interior furniture island must not create extra rooms");

  const names = analyzed.regions.map((r) => r.name).sort();
  assert.deepEqual(names, ["Corridor", "Room 302", "Suite 301"]);

  for (const reg of analyzed.regions) {
    assert.ok(reg.points.length >= 4);
    const check = validateRoomPayload({
      name: reg.name,
      floor: reg.floor,
      kind: reg.kind,
      wallHeight: reg.wallHeight,
      points: reg.points,
      walls: reg.walls,
      amenities: reg.amenities,
    });
    assert.equal(check.error, undefined, `Generated room ${reg.name} failed validation: ${check.error}`);
    if (reg.kind === "room") {
      assert.ok(reg.amenities.some((a) => a.type === "bed"), `${reg.name} should have an auto-placed bed`);
      assert.ok(
        reg.walls.some((w) => w.type === "window" || w.type === "balcony side"),
        `${reg.name} exterior walls should have windows/balcony`,
      );
      assert.ok(reg.walls.some((w) => w.type === "door"), `${reg.name} should have a door to corridor`);
    }
  }

  // Label parser strips dimension measurements and repairs common OCR digit lookalikes safely
  assert.equal(parseLabelCandidate("4.5m x 3.2m"), null);
  assert.equal(parseLabelCandidate("1O2")?.name, "Room 102");
  assert.equal(parseLabelCandidate("Suite 405")?.roomType, "suite");
  assert.equal(parseLabelCandidate("Lobby")?.kind, "corridor");
  assert.equal(parseLabelCandidate("Reception")?.roomType, "common");
});
