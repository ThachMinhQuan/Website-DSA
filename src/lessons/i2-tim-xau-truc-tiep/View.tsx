import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { RoleBox } from '../../renderers/RoleBox';
import type { I2Input, I2State } from './trace';

const CW = 30;
const CH = 34;
const LEFT = 28;
const TOP = 22;

export function I2View({ step }: ViewProps<I2Input, I2State, undefined>) {
  const s = step.state;
  if (!s.t) return <p className="text-sm">{step.message}</p>;
  const n = s.t.length;
  const m = s.p.length;
  const showP = s.at >= 0 || (step.anchor === 'dat' && m > n);
  const at = Math.max(0, s.at);
  const cols = Math.max(n, showP ? at + m : 0);
  const covered = new Set<number>();
  for (const f of s.found) for (let k = 0; k < m; k++) covered.add(f - 1 + k);

  const tRole = (c: number): Role => {
    if (s.at >= 0 && c >= at && c < at + m) {
      const k = c - at;
      if (step.anchor === 'khop') return 'ket-qua';
      if (step.anchor === 'so') {
        if (k < s.ok) return 'da-chot';
        if (k === s.ok && s.bad) return 'loai';
      } else return 'dang-xet';
    }
    return covered.has(c) ? 'ket-qua' : 'chua-xet';
  };
  const pRole = (k: number): Role => {
    if (s.at < 0) return 'loai';
    if (step.anchor === 'khop') return 'ket-qua';
    if (step.anchor === 'so') {
      if (k < s.ok) return 'da-chot';
      if (k === s.ok && s.bad) return 'loai';
    }
    return 'chua-xet';
  };

  const width = LEFT + cols * CW + 8;
  const height = TOP + CH * 2 + 14;
  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.5 }} role="img" aria-label="Chuỗi T và mẫu P đặt ở vị trí đang xét">
        {Array.from({ length: n }, (_, c) => (
          <text key={c} x={LEFT + c * CW + CW / 2} y={TOP - 8} textAnchor="middle" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
            {c + 1}
          </text>
        ))}
        <text x={LEFT - 8} y={TOP + CH / 2 + 5} textAnchor="end" fontSize={13} className="svg-muted" fontFamily="var(--font-mono)">
          T
        </text>
        {[...s.t].map((ch, c) => (
          <RoleBox key={`t${c}`} x={LEFT + c * CW + 1} y={TOP} w={CW - 2} h={CH - 2} rx={3} role={tRole(c)} text={ch} fontSize={14} />
        ))}
        {showP && (
          <>
            <text x={LEFT - 8} y={TOP + CH + 10 + CH / 2 + 5} textAnchor="end" fontSize={13} className="svg-muted" fontFamily="var(--font-mono)">
              P
            </text>
            {[...s.p].map((ch, k) => (
              <RoleBox key={`p${k}`} x={LEFT + (at + k) * CW + 1} y={TOP + CH + 10} w={CW - 2} h={CH - 2} rx={3} role={pRole(k)} text={ch} fontSize={14} />
            ))}
          </>
        )}
      </svg>
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">Vị trí đã khớp: </span>
          <span className="font-mono font-bold">{s.found.length ? s.found.join(', ') : 'chưa có'}</span>
        </div>
        <div>
          <span className="text-muted">Đang đặt mẫu ở: </span>
          <span className="font-mono font-bold">{s.at >= 0 ? s.at + 1 : '–'}</span>
        </div>
      </div>
    </div>
  );
}
