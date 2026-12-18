import { Bath, BedDouble, Droplets, Monitor, Plug, ShowerHead, Snowflake, Toilet, Wifi, Wine, DoorClosed, Plus } from "lucide-react";

const symbols = {
  bed: BedDouble, TV: Monitor, AC: Snowflake, "WiFi router": Wifi, socket: Plug,
  "washroom unit": Droplets, minibar: Wine, wardrobe: DoorClosed,
  Bathtub: Bath, Shower: ShowerHead, Toilet, Basin: Droplets,
};

// Both projections use the same ordered list. Only transforms change during
// a drag, without separate React roots or a layout read for each amenity.
export function RoomMarkers({ layer, items, report }) {
  return (
    <div className="mh-markers" ref={layer} role="group" aria-label="Report an issue with a room amenity">
      {items.map(({ _id, type, fixture, status = "working" }, index) => {
        const name = fixture || type;
        const Icon = symbols[name] || Plus;
        return (
          <button type="button" key={fixture || _id || type + index}
            className={"mh-pin" + (status === "working" ? "" : " mh-needs")}
            onClick={() => report(type, fixture)}
            aria-label={"Report " + name + " issue"} title={name + " · " + status.replaceAll("_", " ")}>
            <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
            <em>{name}</em>
          </button>
        );
      })}
    </div>
  );
}

