import "../styles.css";
import "../admin.css";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Expand, Minimize, Pencil, X } from "lucide-react";
import { useRehearsal } from "./rehearsal.js";
import { Arrival, Dispatch } from "./Service.jsx";
import { Suite, Explore, Dining } from "./Property.jsx";
import { Owner, Pilot, Roadmap, Roles, Timeline } from "./Story.jsx";
import HotelBrand from "../components/HotelBrand.jsx";
import "./showcase.css";

const scenes = [
  ["01", "Welcome", "0:00", 1, Cover],
  ["02", "The missing minutes", "0:00", 1, Timeline],
  ["03", "Five panels", "2:05", 1, Roles],
  ["04", "Check-in & Wi-Fi", "3:10", 2, Arrival],
  ["05", "Dispatch & resolution", "4:10", 2, Dispatch],
  ["06", "3D suite editor", "5:30", 2, Suite],
  ["07", "Breakfast queue", "7:05", 2, Dining],
  ["08", "Public spaces", "8:35", 2, Explore],
  ["09", "Owner investigation", "9:30", 1, Owner],
  ["10", "30-day pilot", "11:30", 1, Pilot],
  ["11", "Voice & assignment", "13:25", 2, Roadmap],
  ["02", "Closing", "14:35", 1, Timeline],
];

function Cover({ names, edit, go }) {
  return (
    <div className="sp-cover">
      <div className="sp-kicker">InnSight · Hotel Management</div>
      <h1>
        Where did the
        <br />
        other <em>25 minutes</em> go?
      </h1>
      <div className="sp-row">
        <button className="sp-cta" onClick={() => go(1)}>
          Follow the request <ArrowRight />
        </button>
        <button onClick={edit} aria-label="Edit presenters">
          <Pencil size={17} />
          {names.filter(Boolean).join("  ·  ") || "Add presenters"}
        </button>
      </div>
    </div>
  );
}

export default function Showcase() {
  const { data, busy, error, run, open, clear } = useRehearsal();
  const [index, setIndex] = useState(() =>
    Math.min(11, Math.max(0, parseInt(location.hash.slice(1), 10) - 1 || 0)),
  );
  const [names, setNames] = useState(() =>
    ["Team", "Speaker 1", "Speaker 2"].map((k) => localStorage.getItem("stage." + k) || ""),
  );
  const [full, setFull] = useState(false);
  const menu = useRef(null),
    edit = useRef(null),
    group = useRef(null);
  const [num, title, start, speaker, Scene] = scenes[index];
  function go(next) {
    menu.current.close();
    if (next < 0 || next >= scenes.length) return;
    clear();
    history.replaceState(null, "", "#" + (next + 1));
    setIndex(next);
    group.current.scrollTo(0, 0);
  }
  useEffect(() => {
    function key(e) {
      if (
        e.defaultPrevented ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.target.closest("input,select,textarea,dialog,.hotel-map-panorama")
      )
        return;
      if (e.key === "ArrowRight" || e.key === "PageDown") go(index + 1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") go(index - 1);
    }
    const toggle = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("keydown", key);
    document.addEventListener("fullscreenchange", toggle);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("fullscreenchange", toggle);
    };
  });
  const props = { ...data, names, go, open, run, closing: index === 11, edit: () => edit.current.showModal() };
  return (
    <main ref={group} className={"pitch scene-" + index}>
      <div className="sp-top">
        <button className="sp-brand" onClick={() => go(0)}>
          <HotelBrand />
        </button>
        <button onClick={() => menu.current.showModal()} aria-label="Choose visual">
          <b>{num}</b> {title} <ChevronDown size={17} />
        </button>
        <div className="sp-row">
          <span className="sp-live">
            {index === 10 ? "Roadmap" : index === 9 ? "Illustrative" : data ? "Sample hotel" : "Connecting…"}
          </span>
          {document.fullscreenEnabled && (
            <button
              aria-label="Toggle fullscreen"
              onClick={() =>
                (full ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(
                  () => {},
                )
              }
            >
              {full ? <Minimize /> : <Expand />}
            </button>
          )}
        </div>
      </div>
      <div className="sp-content" key={index}>
        {data ? (
          <fieldset disabled={busy}>
            <Scene {...props} />
          </fieldset>
        ) : (
          <p role="status">{error ? "Unable to load the sample hotel." : "Opening the sample hotel…"}</p>
        )}
      </div>
      <div className="sp-bottom">
        <span>
          {start} <b>{names[speaker] || "Speaker " + speaker}</b>
        </span>
        <nav aria-label="Pitch sequence">
          {scenes.map(([id, label], i) => (
            <button
              key={i}
              title={label}
              aria-label={label}
              aria-current={index === i ? "step" : undefined}
              onClick={() => go(i)}
            >
              {i === 11 ? "↺" : id}
            </button>
          ))}
        </nav>
        <div className="sp-row">
          <button aria-label="Previous visual" disabled={!index} onClick={() => go(index - 1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next visual" className="sp-cta" onClick={() => go(index === 11 ? 0 : index + 1)}>
            {index === 11 ? "Home" : "Next"} <ArrowRight />
          </button>
        </div>
      </div>
      {error && (
        <div role="alert" className="sp-error">
          {error}
          <button onClick={() => (data ? run(() => {}) : location.reload())}>Retry sync</button>
          <button onClick={clear}>
            <X />
          </button>
        </div>
      )}
      <dialog ref={menu} aria-label="Pitch chapters">
        <div className="sp-row">
          <h3>Presentation</h3>
          <button onClick={() => menu.current.close()}>
            <X />
          </button>
        </div>
        {scenes.map(([id, label, time, s], i) => (
          <button key={i} className="sp-chapter" onClick={() => go(i)}>
            <b>
              {id} · {label}
            </b>{" "}
            {time} · {names[s] || "Speaker " + s}
          </button>
        ))}
      </dialog>
      <dialog ref={edit} aria-label="Presenters">
        <form
          method="dialog"
          onSubmit={(e) => {
            const values = ["Team", "Speaker 1", "Speaker 2"].map((k) => {
              const v = e.currentTarget.elements.namedItem(k).value.trim();
              localStorage.setItem("stage." + k, v);
              return v;
            });
            setNames(values);
          }}
        >
          <h3>Presenters</h3>
          {["Team", "Speaker 1", "Speaker 2"].map((k, i) => (
            <label key={k}>
              {k}
              <input maxLength={32} name={k} defaultValue={names[i]} />
            </label>
          ))}
          <button className="sp-cta">Save names</button>
        </form>
      </dialog>
    </main>
  );
}
