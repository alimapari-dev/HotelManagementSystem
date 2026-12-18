import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, getApiErrorMessage } from "../../utils/api.js";
import { MapDiagram, PlaceDetails } from "./MapView.jsx";

const OrbitMap = lazy(() => import("./OrbitMap.jsx"));

export default function Explore({ mapRevision }) {
  const [floors, setFloors] = useState(null);
  const [orbit, setOrbit] = useState(false);
  const [floor, setFloor] = useState("");
  const [chosen, setChosen] = useState(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    api.get("/api/guest/map", { signal: controller.signal }).then(({ data }) => {
      if (controller.signal.aborted) return;
      setFloors(data);
      setError("");
    }).catch((err) => {
      if (!controller.signal.aborted) setError(getApiErrorMessage(err, "Could not load the hotel map."));
    });
    return () => controller.abort();
  }, [mapRevision, retry]);

  const map = floors?.find((item) => String(item.floor) === floor) || floors?.[0];
  const selected = map?.places.findIndex((place) => place._id === chosen) ?? -1;
  return (
    <>
      <h1>Explore hotel</h1>
      {error && <p role="alert">{error} <button onClick={() => setRetry((value) => value + 1)}>Retry</button></p>}
      {!floors && !error && <p role="status">Loading the hotel map…</p>}
      {floors?.length === 0 && <p>The hotel has not published an exploration map yet.</p>}
      {map && (
        <>
          <label>Floor
            <select value={String(map.floor)} onChange={(event) => { setFloor(event.target.value); setChosen(null); }}>
              {floors.map((item) => <option key={item.floor} value={item.floor}>{item.label}</option>)}
            </select>
          </label>
          <div className="lr-chips">
            <button type="button" aria-pressed={!orbit} onClick={() => setOrbit(false)}>Floor plan</button>
            <button type="button" aria-pressed={orbit} onClick={() => setOrbit(true)}>3D map</button>
            <Link className="lr-link" to="/guest/room">My room</Link>
          </div>
          {orbit ? <Suspense fallback={<p>Loading 3D map…</p>}><OrbitMap key={map.floor} map={map} selected={selected}
            select={index => setChosen(map.places[index]._id)} /></Suspense> :
            <MapDiagram map={map} selected={selected} select={index => setChosen(map.places[index]._id)} />}
          <div className="lr-split">
            <div>
              <h2>Facilities</h2>
              {!map.places.length && <p>No public facilities have been listed for {map.label}.</p>}
              {map.places.map((place, index) => (
                <button type="button" className="lr-item" key={place._id} aria-pressed={index === selected}
                  onClick={() => setChosen(place._id)}>
                  {index + 1}. {place.name} {place.location && <small>{place.location}</small>}
                </button>
              ))}
            </div>
            {selected >= 0 && <div>
              <PlaceDetails key={chosen} place={map.places[selected]} />
              {map.places.filter(p => map.places[selected].links?.includes(p._id)).map(next =>
                <button type="button" key={next._id} className="lr-item" onClick={() => setChosen(next._id)}>
                  Visit {next.name} →
                </button>)}
              <Link className="lr-primary" to="/guest/report-issue" state={{ from: "/guest/explore", facility: {
                id: chosen, floor: map.floor, name: map.places[selected].name,
              } }}>Report an issue here</Link>
            </div>}
          </div>
        </>
      )}
    </>
  );
}
