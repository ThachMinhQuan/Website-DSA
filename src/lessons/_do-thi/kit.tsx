// Bộ công cụ chung cho các bài đồ thị (nhóm G): đọc dữ liệu, vị trí đỉnh, trình sửa bằng hình, tách vai trò.
import type { ComponentType } from 'react';
import type { EditorProps } from '../../components/sim-types';
import type { Mark, ParseResult, Preset, Role } from '../../engine/types';
import { ensurePositions, type GEdge, type Positions } from '../../renderers/graph';
import { GraphEditor } from '../../renderers/GraphEditor';

export interface GraphAux {
  key: string;
  pos: Positions;
}

export const EMPTY_AUX: GraphAux = { key: '', pos: {} };

export type GraphPreset = Preset & { pos?: Positions };

export interface GraphSpec {
  directed: boolean;
  weighted: boolean;
  maxN: number;
  maxM: number;
  /** tên các đỉnh ghi thêm ở dòng đầu sau n m (ví dụ ['s'] hoặc ['s', 't']) */
  extra?: string[];
  wMax?: number;
  allowNeg?: boolean;
  selfLoops?: boolean;
  multi?: boolean;
  /** m được phép bằng 0 (mặc định có) */
  minM?: number;
}

export interface GraphInput {
  n: number;
  edges: GEdge[];
  extra: number[];
}

const isInt = (x: number) => Number.isInteger(x);

/** Đọc "n m [đỉnh thêm]" rồi m cạnh "u v [w]", theo token nên chịu được xuống dòng tuỳ ý. */
export function parseGraph(text: string, spec: GraphSpec, from = 0): ParseResult<GraphInput> & { next?: number } {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  const ex = spec.extra ?? [];
  const head = ['n', 'm', ...ex];
  if (tok.length - from < head.length) return { ok: false, error: `Dòng đầu cần ${head.length} số: ${head.join(', ')}.` };
  const hv = tok.slice(from, from + head.length).map(Number);
  const bad = hv.findIndex((x) => !isInt(x));
  if (bad >= 0) return { ok: false, error: `${head[bad]} = "${tok[from + bad]}" không phải số nguyên.` };
  const [n, m] = hv;
  if (n < 1 || n > spec.maxN) return { ok: false, error: `n = ${n}: cần 1 ≤ n ≤ ${spec.maxN}.` };
  if (m < (spec.minM ?? 0) || m > spec.maxM) return { ok: false, error: `m = ${m}: cần ${spec.minM ?? 0} ≤ m ≤ ${spec.maxM}.` };
  const extra = hv.slice(2);
  for (let i = 0; i < ex.length; i++) if (extra[i] < 1 || extra[i] > n) return { ok: false, error: `Đỉnh ${ex[i]} = ${extra[i]} phải từ 1 đến ${n}.` };
  const per = spec.weighted ? 3 : 2;
  let p = from + head.length;
  if (tok.length - p < m * per) return { ok: false, error: `Cần ${m} cạnh, mỗi cạnh ${per} số (${spec.weighted ? 'u v w' : 'u v'}); dữ liệu chỉ đủ cho ${Math.floor((tok.length - p) / per)} cạnh.` };
  const edges: GEdge[] = [];
  const seen = spec.multi ? null : new Set<number>();
  const arrow = spec.directed ? '→' : '–';
  for (let k = 1; k <= m; k++) {
    const u = Number(tok[p]);
    const v = Number(tok[p + 1]);
    const w = spec.weighted ? Number(tok[p + 2]) : 1;
    p += per;
    if (!isInt(u) || !isInt(v) || u < 1 || u > n || v < 1 || v > n) return { ok: false, error: `Cạnh thứ ${k}: đỉnh phải là số nguyên từ 1 đến ${n}.` };
    if (!isInt(w)) return { ok: false, error: `Cạnh thứ ${k}: trọng số "${tok[p - 1]}" không phải số nguyên.` };
    if (spec.weighted) {
      const wm = spec.wMax ?? 1e9;
      if (w < 0 && !spec.allowNeg) return { ok: false, error: `Cạnh thứ ${k}: trọng số phải không âm.` };
      if (Math.abs(w) > wm) return { ok: false, error: `Cạnh thứ ${k}: trọng số phải có trị tuyệt đối ≤ ${wm}.` };
    }
    if (u === v && !spec.selfLoops) return { ok: false, error: `Cạnh thứ ${k}: ${u} ${arrow} ${v} là khuyên, đề không cho phép.` };
    if (seen) {
      const a = spec.directed ? u : Math.min(u, v);
      const b = spec.directed ? v : Math.max(u, v);
      const key = a * (n + 1) + b;
      if (seen.has(key)) return { ok: false, error: `Cạnh thứ ${k}: cạnh ${u} ${arrow} ${v} bị lặp, đề bảo đảm không có cạnh trùng.` };
      seen.add(key);
    }
    edges.push({ u, v, w });
  }
  return { ok: true, value: { n, edges, extra }, next: p };
}

/** Văn bản dữ liệu từ đồ thị (dùng khi sửa bằng hình). */
export function graphText(n: number, edges: GEdge[], extra: number[], weighted: boolean): string {
  const head = [n, edges.length, ...extra].join(' ');
  return `${head}\n${edges.map((e) => (weighted ? `${e.u} ${e.v} ${e.w}` : `${e.u} ${e.v}`)).join('\n')}`.trim();
}

export const graphKey = (n: number, edges: GEdge[]) => `${n}|${edges.map((e) => `${e.u}-${e.v}`).join(',')}`;

/** Bảng vị trí đỉnh của các bộ có sẵn, khoá theo hình dạng đồ thị. */
export function presetPositions(presets: GraphPreset[], parse: (t: string) => ParseResult<{ n: number; edges: GEdge[] }>): Map<string, Positions> {
  const out = new Map<string, Positions>();
  for (const p of presets) {
    if (!p.pos) continue;
    const r = parse(p.text);
    if (r.ok) out.set(graphKey(r.value.n, r.value.edges), p.pos);
  }
  return out;
}

export function positionsFor(n: number, edges: GEdge[], aux: GraphAux, presetPos: Map<string, Positions>): Positions {
  const key = graphKey(n, edges);
  return ensurePositions(n, aux.key === key ? aux.pos : presetPos.get(key));
}

/** Tách vai trò theo đích "node:x" và "edge:k". */
export function splitRoles(marks: Mark[]): { nodeRoles: Map<number, Role>; edgeRoles: Map<number, Role> } {
  const nodeRoles = new Map<number, Role>();
  const edgeRoles = new Map<number, Role>();
  for (const m of marks) {
    if (m.target.startsWith('node:')) nodeRoles.set(Number(m.target.slice(5)), m.role);
    else if (m.target.startsWith('edge:')) edgeRoles.set(Number(m.target.slice(5)), m.role);
  }
  return { nodeRoles, edgeRoles };
}

/** Trình sửa đồ thị bằng hình cho một bài: giữ các đỉnh thêm (s, t) và phần dữ liệu phía sau đồ thị (nếu có). */
export function makeGraphEditor<I extends GraphInput>(
  spec: GraphSpec & { editN?: number; editM?: number },
  presetPos: () => Map<string, Positions>,
  toText: (input: I, n: number, edges: GEdge[]) => string = (input, n, edges) =>
    graphText(
      n,
      edges,
      input.extra.map((x) => Math.min(x, n)),
      spec.weighted,
    ),
): ComponentType<EditorProps<I, GraphAux>> {
  return function GraphLessonEditor({ input, onText, aux, setAux }: EditorProps<I, GraphAux>) {
    if (!input) return <p className="text-bad">Dữ liệu hiện tại chưa hợp lệ. Sửa trong ô nhập trước.</p>;
    const pos = positionsFor(input.n, input.edges, aux, presetPos());
    const maxN = spec.editN ?? 15;
    const maxM = spec.editM ?? 40;
    return (
      <GraphEditor
        data={{ n: input.n, edges: input.edges, directed: spec.directed }}
        pos={pos}
        maxN={maxN}
        weighted={spec.weighted}
        allowNegative={spec.allowNeg}
        onChange={(d, p) => {
          if (d.edges.length > maxM) return;
          setAux({ key: graphKey(d.n, d.edges), pos: p });
          onText(toText(input, d.n, d.edges));
        }}
        onPos={(p) => setAux({ key: graphKey(input.n, input.edges), pos: p })}
      />
    );
  };
}

/** Sinh đồ thị ngẫu nhiên nhỏ (không khuyên, không cạnh lặp). */
export function randomEdges(n: number, m: number, directed: boolean, rnd: (lo: number, hi: number) => number): [number, number][] {
  const out: [number, number][] = [];
  const seen = new Set<string>();
  const cap = directed ? n * (n - 1) : (n * (n - 1)) / 2;
  m = Math.min(m, cap);
  while (out.length < m) {
    const u = rnd(1, n);
    const v = rnd(1, n);
    if (u === v) continue;
    const key = directed ? `${u},${v}` : `${Math.min(u, v)},${Math.max(u, v)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push([u, v]);
  }
  return out;
}
