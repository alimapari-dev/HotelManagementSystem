import { paintRoads } from "./roadPaint.js";

self.onmessage = ({ data: crowns }) => {
  const { paving, asphalt } = paintRoads(crowns);
  crowns.close();
  self.postMessage({ paving, asphalt }, [paving.data.buffer, asphalt.data.buffer]);
};
