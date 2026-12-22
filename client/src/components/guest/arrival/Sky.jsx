import HotelBrand from "../../HotelBrand.jsx";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { skyAt } from "./path.js";

export default function Sky({ number, onDoor, onScroll, hidden, poster, posterLayer, welcome, layer, progress }) {
  const { title, drift } = skyAt(progress);
  return (
    <div className="mh-sky" aria-hidden={hidden} inert={hidden || undefined}>
      {poster && <div ref={posterLayer} className="mh-heaven" style={{ "--flight": Math.min(1, progress / .154) }} />}
      <div ref={layer} className="mh-sky-type" style={{ opacity: title }}>
        <div className="mh-sign">
          <HotelBrand />
          <small>MUMBAI</small>
        </div>
        <div ref={welcome} className="mh-welcome" style={{ "--drift": drift }}>
          <div className="mh-small">{number ? "Welcome to the guests of" : "Welcome to"}</div>
          <h1 className={!number || number.length > 4 ? "mh-long-title" : undefined}>
            {number ? (
              <>
                Room <i>Nº</i> {number}
              </>
            ) : (
              "InnSight"
            )}
          </h1>
        </div>
        <button type="button" className="mh-skip" onClick={onDoor}>
          Skip to door <ArrowUpRight size={15} />
        </button>
        <button type="button" className="mh-begin" onClick={onScroll}>
          <span>Scroll to enter</span>
          <ArrowDown strokeWidth={1.25} />
        </button>
      </div>
    </div>
  );
}
