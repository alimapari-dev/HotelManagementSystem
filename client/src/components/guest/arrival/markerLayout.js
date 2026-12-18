// Inputs are screen pixels. Move close targets apart symmetrically, then
// constrain their centres to the visible stage, including on narrow phones.
export function spreadMarkers(points, width, height, left = 0) {
  const spacing = width - left < 800 ? 38 : 46;
  for (let pass = 0; pass < 8; pass++) {
    let moved = false;
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let k = 0; k < i; k++) {
        const b = points[k], dx = a.x - b.x || .001, dy = a.y - b.y;
        const square = dx * dx + dy * dy;
        if (square >= spacing * spacing) continue;
        const shift = .5 * (spacing / Math.sqrt(square) - 1);
        a.x += dx * shift;
        a.y += dy * shift;
        b.x -= dx * shift;
        b.y -= dy * shift;
        moved = true;
      }
    }
    for (const point of points) {
      point.x = Math.max(left + 20, Math.min(width - 20, point.x));
      point.y = Math.max(20, Math.min(height - 20, point.y));
    }
    if (!moved) break;
  }
  return points;
}

export function positionMarkers(layer, points, width, height, left) {
  if (!layer || points.length !== layer.children.length) return;
  spreadMarkers(points, width, height, left);
  for (let i = 0; i < points.length; i++) {
    const { x, y } = points[i];
    layer.children[i].style.transform = "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px,0) translate(-50%,-50%)";
  }
  layer.style.visibility = "visible";
}
