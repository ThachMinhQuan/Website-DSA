export interface GEdge {
  u: number;
  v: number;
  w: number;
}

export interface GraphData {
  n: number;
  edges: GEdge[];
  directed: boolean;
}

export type Positions = Record<number, { x: number; y: number }>;

export const GW = 640;
export const GH = 400;
export const NODE_R = 19;

/** Đỉnh 1..n xếp trên một vòng tròn. */
export function circlePos(i: number, n: number): { x: number; y: number } {
  if (n === 1) return { x: GW / 2, y: GH / 2 };
  const a = -Math.PI / 2 + ((i - 1) * 2 * Math.PI) / n;
  return { x: Math.round(GW / 2 + Math.cos(a) * (GW / 2 - 70)), y: Math.round(GH / 2 + Math.sin(a) * (GH / 2 - 45)) };
}

/** Giữ vị trí đã có, đỉnh nào chưa có thì đặt trên vòng tròn. */
export function ensurePositions(n: number, pos: Positions | undefined): Positions {
  const out: Positions = {};
  for (let i = 1; i <= n; i++) out[i] = pos?.[i] ?? circlePos(i, n);
  return out;
}

/** Đường cong cho từng cạnh: các cạnh nối cùng một cặp đỉnh được tách ra hai bên. */
export function edgeGeometry(edges: GEdge[], pos: Positions) {
  const groups = new Map<string, number[]>();
  edges.forEach((e, k) => {
    const key = `${Math.min(e.u, e.v)},${Math.max(e.u, e.v)}`;
    groups.set(key, [...(groups.get(key) ?? []), k]);
  });
  return edges.map((e, k) => {
    const a = pos[e.u];
    const b = pos[e.v];
    if (!a || !b) return null;
    if (e.u === e.v) {
      // khuyên: vòng nhỏ phía trên đỉnh
      const d = `M${a.x - 8},${a.y - NODE_R + 2} C${a.x - 34},${a.y - 62} ${a.x + 34},${a.y - 62} ${a.x + 8},${a.y - NODE_R + 2}`;
      return { d, lx: a.x, ly: a.y - 54 };
    }
    const lo = Math.min(e.u, e.v);
    const hi = Math.max(e.u, e.v);
    const g = groups.get(`${lo},${hi}`)!;
    const idx = g.indexOf(k);
    const off = (idx - (g.length - 1) / 2) * 30;
    const P = pos[lo];
    const Q = pos[hi];
    const dx = Q.x - P.x;
    const dy = Q.y - P.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const mx = (a.x + b.x) / 2 + nx * off * 2;
    const my = (a.y + b.y) / 2 + ny * off * 2;
    // rút ngắn hai đầu để mũi tên chạm viền đỉnh
    const sx = a.x + ((mx - a.x) / (Math.hypot(mx - a.x, my - a.y) || 1)) * NODE_R;
    const sy = a.y + ((my - a.y) / (Math.hypot(mx - a.x, my - a.y) || 1)) * NODE_R;
    const ex = b.x - ((b.x - mx) / (Math.hypot(b.x - mx, b.y - my) || 1)) * (NODE_R + 2);
    const ey = b.y - ((b.y - my) / (Math.hypot(b.x - mx, b.y - my) || 1)) * (NODE_R + 2);
    const d = `M${sx},${sy} Q${mx},${my} ${ex},${ey}`;
    const lx = 0.25 * a.x + 0.5 * mx + 0.25 * b.x;
    const ly = 0.25 * a.y + 0.5 * my + 0.25 * b.y;
    return { d, lx, ly };
  });
}
