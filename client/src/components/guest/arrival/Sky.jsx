import HotelBrand from "../../HotelBrand.jsx";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { skyAt } from "./path.js";

export default function Sky({ number, onDoor, onScroll, hidden, poster, layer, progress }) {
  const { title, drift } = skyAt(progress);
  return (
    <div className="mh-sky" aria-hidden={hidden} inert={hidden || undefined}>
      <div className={"mh-heaven" + (poster ? "" : " is-clear")} aria-hidden="true" />
      <div ref={layer} className="mh-sky-type" style={{ opacity: title, "--drift": drift }}>
        <div className="mh-sign">
          <HotelBrand />
          <small>MUMBAI</small>
        </div>
        <div className="mh-welcome">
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
