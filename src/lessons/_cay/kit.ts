// Bộ đồ nghề chung cho các bài về cây (nhóm H): đọc số, đọc n − 1 cạnh, đặt gốc, bố cục hình.
import { tidyLayout } from '../../renderers/TreeView';

export type IntsResult = { ok: true; nums: number[] } | { ok: false; error: string };

/** Tách mọi số nguyên (có thể âm) trong văn bản; báo lỗi ở token đầu tiên không hợp lệ. */
export function readInts(text: string): IntsResult {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dữ liệu trống: dòng đầu cần số n.' };
  const nums: number[] = [];
  for (const t of tok) {
    if (!/^-?\d+$/.test(t)) return { ok: false, error: `"${t}" không phải số nguyên.` };
    const x = Number(t);
    if (!Number.isSafeInteger(x)) return { ok: false, error: `"${t}" quá lớn.` };
    nums.push(x);
  }
  return { ok: true, nums };
}

export type TreeEdgesResult = { ok: true; edges: [number, number][]; next: number } | { ok: false; error: string };

/** Đọc n − 1 cạnh bắt đầu ở vị trí at; kiểm tra đỉnh trong 1..n và không tạo chu trình. */
export function readTreeEdges(nums: number[], at: number, n: number): TreeEdgesResult {
  if (nums.length < at + 2 * (n - 1)) return { ok: false, error: `Cần ${n - 1} cạnh (${2 * (n - 1)} số), đang thiếu.` };
  const root = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x: number): number => {
    while (root[x] !== x) x = root[x] = root[root[x]];
    return x;
  };
  const edges: [number, number][] = [];
  for (let k = 0; k < n - 1; k++) {
    const u = nums[at + 2 * k];
    const v = nums[at + 2 * k + 1];
    if (u < 1 || u > n || v < 1 || v > n) return { ok: false, error: `Cạnh thứ ${k + 1} (${u} ${v}): đỉnh phải trong 1..${n}.` };
    if (u === v) return { ok: false, error: `Cạnh thứ ${k + 1} nối ${u} với chính nó.` };
    const a = find(u);
    const b = find(v);
    if (a === b) return { ok: false, error: `Cạnh ${u} ${v} tạo chu trình: dữ liệu phải là một cây.` };
    root[a] = b;
    edges.push([u, v]);
  }
  return { ok: true, edges, next: at + 2 * (n - 1) };
}

/** Danh sách kề theo đúng thứ tự cạnh trong dữ liệu (như code C++ và Python push_back/append). */
export function adjacency(n: number, edges: [number, number][]): number[][] {
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  return adj;
}

export interface Rooted {
  par: number[];
  depth: number[];
  children: Map<number, number[]>;
  /** thứ tự DFS tiền thứ tự, con theo thứ tự danh sách kề */
  pre: number[];
}

/** Đặt gốc, con theo thứ tự danh sách kề; duyệt không đệ quy. */
export function rootTree(n: number, edges: [number, number][], root = 1): Rooted {
  const adj = adjacency(n, edges);
  const par = new Array<number>(n + 1).fill(0);
  const depth = new Array<number>(n + 1).fill(0);
  const children = new Map<number, number[]>();
  const pre: number[] = [];
  const st = [root];
  const it = new Array<number>(n + 1).fill(0);
  pre.push(root);
  while (st.length) {
    const u = st[st.length - 1];
    if (it[u] < adj[u].length) {
      const v = adj[u][it[u]++];
      if (v === par[u]) continue;
      par[v] = u;
      depth[v] = depth[u] + 1;
      children.set(u, [...(children.get(u) ?? []), v]);
      pre.push(v);
      st.push(v);
    } else st.pop();
  }
  return { par, depth, children, pre };
}

/** Vị trí vẽ cho từng đỉnh (x theo ô, depth theo tầng). */
export function treeLayout(n: number, edges: [number, number][], root = 1) {
  const r = rootTree(n, edges, root);
  return { ...r, lay: tidyLayout(root, r.children) };
}

/** Văn bản n − 1 cạnh của một cây ngẫu nhiên (cha của i + 1 chọn trong 1..i). */
export function randomTreeEdges(n: number, rnd: (a: number, b: number) => number): string {
  return Array.from({ length: n - 1 }, (_, i) => `${rnd(1, i + 1)} ${i + 2}`).join('\n');
}
