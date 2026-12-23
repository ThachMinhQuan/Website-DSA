import { useId } from 'react';
import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { ArrowMarkers, RoleBox } from '../../renderers/RoleBox';
import { tidyLayout } from '../../renderers/TreeView';
import type { I8Input, I8State } from './trace';

const SLOT = 50;
const LEVEL = 62;
const NW = 44;
const NH = 34;
const PAD = 14;

export function I8View({ step }: ViewProps<I8Input, I8State, undefined>) {
  const uid = useId().replace(/:/g, '');
  const s = step.state;
  if (!s.str.length) return <p className="text-sm">{step.message}</p>;
  const m = s.str.length;
  const children = new Map<number, number[]>();
  for (let v = 1; v < m; v++) {
    const p = s.parent[v];
    if (!children.has(p)) children.set(p, []);
    children.get(p)!.push(v);
  }
  for (const list of children.values()) list.sort((a, b) => (s.str[a] < s.str[b] ? -1 : 1));
  const lay = tidyLayout(0, children);
  const maxX = Math.max(0, ...[...lay.values()].map((p) => p.x));
  const maxD = Math.max(0, ...[...lay.values()].map((p) => p.depth));
  const width = PAD * 2 + (maxX + 1) * SLOT;
  const height = PAD * 2 + maxD * LEVEL + NH;
  const at = (u: number) => {
    const p = lay.get(u)!;
    return { x: PAD + p.x * SLOT + SLOT / 2, y: PAD + p.depth * LEVEL + NH / 2 };
  };
  const path = new Set(s.path);
  const role = (u: number): Role => {
    if (u === s.cur) return 'dang-xet';
    if (u === s.target) return 'ket-qua';
    if (path.has(u)) return 'so-sanh';
    if (s.isEnd[u]) return 'da-chot';
    return 'chua-xet';
  };
  const showCnt = s.phase === 'di' || s.phase === 'lui' || s.phase === 'don' || s.phase === 'in';
  const fails = Array.from({ length: m }, (_, v) => v).filter((v) => v > 0 && s.fail[v] >= 0 && (s.fail[v] !== 0 || v === s.hot));

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.4 }} role="img" aria-label="Trie các từ khoá và liên kết lùi">
        <ArrowMarkers prefix={uid} />
        {Array.from({ length: m }, (_, v) => v)
          .filter((v) => v > 0)
          .map((v) => {
            const a = at(s.parent[v]);
            const b = at(v);
            return <line key={`e${v}`} x1={a.x} y1={a.y + NH / 2} x2={b.x} y2={b.y - NH / 2} className="re re-chua-xet" />;
          })}
        {fails.map((v) => {
          const a = at(v);
          const b = at(s.fail[v]);
          const r: Role = v === s.hot ? 'dang-xet' : 'chua-xet';
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          // uốn cong sang một bên để không đè cạnh trie
          const cx = mx + (-dy / len) * 34;
          const cy = my + (dx / len) * 34;
          const sx = a.x + (dx / len) * (NW / 2);
          const sy = a.y + (dy / len) * (NH / 2);
          const ex = b.x - (dx / len) * (NW / 2 + 2);
          const ey = b.y - (dy / len) * (NH / 2 + 2);
          return (
            <path
              key={`f${v}`}
              d={`M${sx},${sy} Q${cx},${cy} ${ex},${ey}`}
              className={`re re-${r}`}
              fill="none"
              strokeDasharray="5 4"
              opacity={r === 'chua-xet' ? 0.55 : 1}
              markerEnd={`url(#${uid}-${r})`}
            />
          );
        })}
        {Array.from({ length: m }, (_, u) => {
          const p = at(u);
          const label = u === 0 ? '∅' : s.str[u];
          return (
            <RoleBox
              key={u}
              x={p.x - NW / 2}
              y={p.y - NH / 2}
              w={NW}
              h={NH}
              rx={10}
              role={role(u)}
              text={label}
              sub={showCnt && s.cnt[u] ? `×${s.cnt[u]}` : undefined}
              fontSize={label.length > 3 ? 10 : 12}
            />
          );
        })}
      </svg>
      {s.phase !== 'chen' && s.phase !== 'lien-ket' && (
        <div className="flex flex-wrap items-center gap-1 font-mono text-sm">
          <span className="mr-1 text-muted">T:</span>
          {[...s.t].map((c, i) => (
            <span
              key={i}
              className={`inline-block w-6 rounded border text-center ${i === s.ti - 1 && (s.phase === 'di' || s.phase === 'lui') ? 'border-2 font-bold' : i < s.ti ? 'opacity-90' : 'opacity-40'}`}
            >
              {c}
            </span>
          ))}
        </div>
      )}
      <table className="text-left font-mono text-xs">
        <thead className="text-muted">
          <tr>
            <th className="pr-4">từ khoá</th>
            <th>số lần</th>
          </tr>
        </thead>
        <tbody>
          {s.words.map((w, p) => (
            <tr key={p}>
              <td className="pr-4">{w}</td>
              <td>{s.ans[p] ?? '?'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-muted">Nút viền đôi: kết thúc một từ khoá. Mũi tên nét đứt: liên kết lùi (liên kết về gốc chỉ vẽ khi đang xét). ×c: số lần dừng ở nút.</p>
    </div>
  );
}
