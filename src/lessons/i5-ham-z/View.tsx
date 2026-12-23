import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { RoleBox } from '../../renderers/RoleBox';
import type { I5Input, I5State } from './trace';

const CW = 32;
const CH = 32;
const LEFT = 30;
const TOP = 20;

function Bracket({ from, to, y, label, dashed }: { from: number; to: number; y: number; label: string; dashed?: boolean }) {
  if (to <= from) return null;
  const x1 = LEFT + from * CW + 3;
  const x2 = LEFT + to * CW - 3;
  return (
    <g stroke="currentColor" fill="none" opacity={0.8}>
      <path d={`M${x1},${y - 5} V${y} H${x2} V${y - 5}`} strokeWidth={1.6} strokeDasharray={dashed ? '4 3' : undefined} />
      <text x={(x1 + x2) / 2} y={y + 13} textAnchor="middle" fontSize={11} stroke="none" fill="currentColor" fontFamily="var(--font-mono)">
        {label}
      </text>
    </g>
  );
}

export function I5View({ step }: ViewProps<I5Input, I5State, undefined>) {
  const s = step.state;
  if (!s.s) return <p className="text-sm">{step.message}</p>;
  const n = s.s.length;
  const a = step.anchor;

  const sRole = (c: number): Role => {
    if (a === 'hop' && c >= s.l && c < s.r) return 'ket-qua';
    if (a === 'mo-rong') {
      // vàng: phần chép từ hộp (không so); viền dày: phần vừa so khớp; đỏ: cặp lệch
      if (s.bad && (c === s.zi || c === s.i + s.zi)) return 'loai';
      if (c >= s.i && c < s.i + s.zi) return c < s.i + s.z0 ? 'so-sanh' : 'da-chot';
      if (c < s.zi) return c < s.z0 ? 'so-sanh' : 'da-chot';
    }
    if (a === 'dung-lai') {
      if (c >= s.i && c < s.r) return 'so-sanh';
      if (c >= s.mirror && c < s.r - s.l) return 'so-sanh';
    }
    return c === s.i ? 'dang-xet' : 'chua-xet';
  };
  const zRole = (c: number): Role => {
    if (c === s.mirror && a === 'dung-lai') return 'so-sanh';
    if (c === s.i) return 'dang-xet';
    return s.z[c] === null ? 'chua-xet' : 'da-chot';
  };

  const yS = TOP;
  const yZ = TOP + CH + 6;
  const yB = yZ + CH + 14;
  const width = LEFT + n * CW + 8;
  const height = yB + 44;
  return (
    <div className="space-y-2">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.5 }} role="img" aria-label="Xâu s, mảng z và hộp [l, r)">
        {Array.from({ length: n }, (_, c) => (
          <text key={c} x={LEFT + c * CW + CW / 2} y={TOP - 7} textAnchor="middle" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
            {c}
          </text>
        ))}
        <text x={LEFT - 8} y={yS + CH / 2 + 5} textAnchor="end" fontSize={13} className="svg-muted" fontFamily="var(--font-mono)">
          s
        </text>
        <text x={LEFT - 8} y={yZ + CH / 2 + 5} textAnchor="end" fontSize={13} className="svg-muted" fontFamily="var(--font-mono)">
          z
        </text>
        {[...s.s].map((ch, c) => (
          <RoleBox key={`s${c}`} x={LEFT + c * CW + 1} y={yS} w={CW - 2} h={CH - 2} rx={3} role={sRole(c)} text={ch} fontSize={14} />
        ))}
        {s.z.map((v, c) => (
          <RoleBox key={`z${c}`} x={LEFT + c * CW + 1} y={yZ} w={CW - 2} h={CH - 2} rx={3} role={zRole(c)} text={v === null ? '·' : v} fontSize={13} />
        ))}
        <Bracket from={s.l} to={s.r} y={yB} label={`hộp [${s.l}, ${s.r})`} />
        {a === 'dung-lai' && <Bracket from={0} to={s.r - s.l} y={yB + 24} label="trùng với hộp" dashed />}
      </svg>
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">Hộp: </span>
          <span className="font-mono font-bold">{s.r > s.l ? `[${s.l}, ${s.r})` : 'rỗng'}</span>
        </div>
        <div>
          <span className="text-muted">Tổng z[1..]: </span>
          <span className="font-mono font-bold">{s.total}</span>
        </div>
      </div>
    </div>
  );
}
