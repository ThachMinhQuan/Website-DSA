import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { RoleBox } from '../../renderers/RoleBox';
import type { F12Input, F12State } from './trace';

const CW = 40;
const X0 = 12;

export function F12View({ step }: ViewProps<F12Input, F12State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.a.length) return <p className="text-sm">{step.message}</p>;
  const n = s.a.length;
  const levels = Math.floor(Math.log2(n)) + 1;
  // bảng: hàng j là tầng j, ô (j, i) là min của [i, i + 2^j - 1]; ô không tồn tại để trống
  const values = Array.from({ length: levels }, (_, j) => Array.from({ length: n }, (_, i) => (s.st[j] && i < s.st[j].length ? String(s.st[j][i]) : '')));
  const roles = new Map<string, Role>();
  for (const m of step.marks) if (m.target.startsWith('g:')) roles.set(m.target.slice(2), m.role);
  if (s.building > 0) for (let i = 1; i < (s.st[s.building]?.length ?? 0); i++) if (!roles.has(`${s.building},${i}`)) roles.set(`${s.building},${i}`, 'da-chot');
  const q = s.l >= 0;
  const len = 1 << Math.max(0, s.k);
  const W = X0 * 2 + n * CW;
  const H = 120;
  const block = (from: number, y: number, role: Role, label: string) => (
    <g>
      <rect x={X0 + from * CW + 2} y={y} width={len * CW - 4} height={14} rx={7} fill={`var(--r-${role}-f)`} stroke={`var(--r-${role}-s)`} strokeWidth={2} />
      <text x={X0 + (from + len / 2) * CW} y={y + 11} textAnchor="middle" fontSize={10} fill="currentColor">
        {label}
      </text>
    </g>
  );
  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxWidth: W * 1.4 }} role="img" aria-label="Mảng độ cao và hai khối phủ đoạn hỏi">
        {s.a.map((v, i) => {
          const inQ = q && i >= s.l && i <= s.r;
          return (
            <g key={i}>
              <RoleBox x={X0 + i * CW + 2} y={8} w={CW - 4} h={CW - 4} role={inQ ? 'so-sanh' : rm.get(`a:${i}`)} text={v} fontSize={13} />
              <text x={X0 + i * CW + CW / 2} y={CW + 18} textAnchor="middle" fontSize={11} className="svg-muted">
                {i + 1}
              </text>
            </g>
          );
        })}
        {q && step.anchor === 'hoi' && (
          <>
            {block(s.l, CW + 28, 'dang-xet', `khối trái 2^${s.k}`)}
            {block(s.r - len + 1, CW + 48, 'so-sanh', `khối phải 2^${s.k}`)}
          </>
        )}
        {q && step.anchor === 'lay-k' && (
          <text x={X0 + ((s.l + s.r + 1) / 2) * CW} y={CW + 44} textAnchor="middle" fontSize={12} fill="currentColor">
            đoạn [{s.l + 1}, {s.r + 1}] dài {s.r - s.l + 1} → k = {s.k}
          </text>
        )}
      </svg>
      <GridView
        values={values}
        roles={roles}
        rowHeaders={Array.from({ length: levels }, (_, j) => `j=${j}`)}
        colHeaders={Array.from({ length: n }, (_, i) => String(i + 1))}
        cellW={34}
        cellH={28}
        title="Bảng thưa st[j][i]: min của 2^j mốc bắt đầu tại mốc i (hàng j dài 1, 2, 4, 8...)"
      />
      <p className="text-sm">
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}
