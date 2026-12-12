import type { GraphEdge, SemanticRelation } from "./types";
type LayoutEdge = GraphEdge & { type?: SemanticRelation["type"] };

export function overviewPositions(ids: string[], edges: LayoutEdge[]) {
  // Canonical order keeps the simulation independent of API ordering and tags.
  const points = [...ids].sort().map((id, i) => {
    const angle = i * 2.39996323, r = 43 * Math.sqrt(i);
    return { id, x: r * Math.cos(angle), y: r * Math.sin(angle), dx: 0, dy: 0 };
  });
  const positions = new Map(points.map(p => [p.id, p]));
  const links = [...edges].sort((a,b) => a.s.localeCompare(b.s) || a.t.localeCompare(b.t) || String(a.type).localeCompare(String(b.type)))
    .map(e => ({ a: positions.get(e.s)!, b: positions.get(e.t)!, strength: !e.type || e.type === "REQUIRES" ? .065 : .018 }));
  const steps = Math.max(100, Math.min(240, Math.round(110000 / Math.max(ids.length, 1))));
  for (let step = 0; step < steps; step++) {
    for (const p of points) { p.dx = -p.x * .009; p.dy = -p.y * .009; }
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let j = 0; j < i; j++) {
        const b = points[j], x = a.x - b.x, y = a.y - b.y;
        const d2 = Math.max(1, x*x + y*y);
        const force = 45 / d2 + (d2 < 2500 ? (50 / Math.sqrt(d2) - 1) * .6 : 0);
        a.dx += x * force; a.dy += y * force;
        b.dx -= x * force; b.dy -= y * force;
      }
    }
    for (const {a,b,strength} of links) {
      const x = b.x - a.x, y = b.y - a.y;
      const force = strength * (1 - 85 / (Math.hypot(x,y) || 1));
      a.dx += x * force; a.dy += y * force;
      b.dx -= x * force; b.dy -= y * force;
    }
    for (const p of points) {
      const scale = Math.min(1, 18 * (1 - step / steps) / (Math.hypot(p.dx,p.dy) || 1));
      p.x += p.dx * scale; p.y += p.dy * scale;
    }
  }
  return new Map(points.map(({id,x,y}) => [id,{x,y}]));
}
