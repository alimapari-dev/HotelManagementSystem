import { lazy, Suspense } from "react";
import { useSearchParams } from "react-router-dom";
import PortalLayout from "../components/PortalLayout.jsx";
import "./builder.css";

const HotelMapEditor = lazy(() => import("./HotelMapEditor.jsx"));
const RoomEditor = lazy(() => import("./RoomEditor.jsx"));
const BuildingManager = lazy(() => import("./BuildingManager.jsx"));

export default function HotelBuilder() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get("roomId") || searchParams.get("tab") === "room" ? "room" : searchParams.get("tab") === "buildings" ? "buildings" : "floor";
  const building = searchParams.get("building") || "main";

  return (
    <PortalLayout
      panel="super_admin"
      title="Hotel Builder"
      actions={
        <div className="segmented-toggle">
          <button type="button" className={tab === "buildings" ? "is-active" : ""}
            onClick={() => tab !== "buildings" && setSearchParams({ tab: "buildings", building })}>
            Buildings
          </button>
          <button
            type="button"
            className={tab === "floor" ? "is-active" : ""}
            onClick={() => tab !== "floor" && setSearchParams({ building })}
          >
            Floor layout
          </button>
          <button
            type="button"
            className={tab === "room" ? "is-active" : ""}
            onClick={() => tab !== "room" && setSearchParams({ tab: "room", building })}
          >
            Room & amenities
          </button>
        </div>
      }
    >
      <div className="builder-embed">
        <Suspense fallback={<p role="status">Loading editor...</p>}>
          {tab === "buildings" ? <BuildingManager /> : tab === "floor" ? <HotelMapEditor /> : <RoomEditor />}
        </Suspense>
      </div>
    </PortalLayout>
  );
}
