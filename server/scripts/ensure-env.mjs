import { randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const target = new URL("../.env", import.meta.url);
const template = await readFile(new URL("../.env.example", import.meta.url), "utf8");
const contents = template.replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${randomBytes(48).toString("hex")}`);

try {
  await writeFile(target, contents, { flag: "wx", mode: 0o600 });
  console.log("Created server/.env for local development. Review MONGODB_URI before starting.");
} catch (error) {
  if (error.code !== "EEXIST") throw error;
}
