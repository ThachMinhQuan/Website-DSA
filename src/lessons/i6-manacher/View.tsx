import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { RoleBox } from '../../renderers/RoleBox';
import type { I6Input, I6State } from './trace';

const CW = 26;
const CH = 30;
const LEFT = 28;
const TOP = 20;

function Bracket({ from, to, y, label, dashed }: { from: number; to: number; y: number; label: string; dashed?: boolean }) {
  if (to < from) return null;
  const x1 = LEFT + from * CW + 3;
  const x2 = LEFT + (to + 1) * CW - 3;
  return (
    <g stroke="currentColor" fill="none" opacity={0.8}>
      <path d={`M${x1},${y - 5} V${y} H${x2} V${y - 5}`} strokeWidth={1.6} strokeDasharray={dashed ? '4 3' : undefined} />
      <text x={(x1 + x2) / 2} y={y + 13} textAnchor="middle" fontSize={11} stroke="none" fill="currentColor" fontFamily="var(--font-mono)">
        {label}
      </text>
    </g>
  );
}

export function I6View({ step }: ViewProps<I6Input, I6State, undefined>) {
  const s = step.state;
  if (!s.t) return <p className="text-sm">{step.message}</p>;
  const m = s.t.length;
  const a = step.anchor;
  const { i, k, k0 } = s;

  const tRole = (c: number): Role => {
    if (a === 'hop' && c >= s.l && c <= s.r) return 'ket-qua';
    if (c === i && (a === 'guong' || a === 'mo-rong')) return 'dang-xet';
    if (a === 'guong') {
      if (Math.abs(c - s.mirror) <= k) return 'so-sanh';
      if (Math.abs(c - i) <= k) return 'so-sanh';
    }
    if (a === 'mo-rong') {
      const d = Math.abs(c - i);
      if (s.bad && d === k + 1) return 'loai';
      if (d <= k0) return 'so-sanh';
      if (d <= k) return 'da-chot';
    }
    return 'chua-xet';
  };
  const pRole = (c: number): Role => {
    if (a === 'guong' && c === s.mirror) return 'so-sanh';
    if (c === i) return 'dang-xet';
    return s.p[c] === null ? 'chua-xet' : 'da-chot';
  };

  const yT = TOP;
  const yP = TOP + CH + 6;
  const yB = yP + CH + 14;
  const width = LEFT + m * CW + 8;
  const height = yB + 48;
  const bestText = s.best ? `${s.best} (từ vị trí ${s.bestStart + 1})` : '0';
  return (
    <div className="space-y-2">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.6 }} role="img" aria-label="Xâu chèn #, bán kính đối xứng p và hộp [l, r]">
        {Array.from({ length: m }, (_, c) => (
          <text key={c} x={LEFT + c * CW + CW / 2} y={TOP - 7} textAnchor="middle" fontSize={9} className="svg-muted" fontFamily="var(--font-mono)">
            {c}
          </text>
        ))}
        <text x={LEFT - 8} y={yT + CH / 2 + 5} textAnchor="end" fontSize={13} className="svg-muted" fontFamily="var(--font-mono)">
          t
        </text>
        <text x={LEFT - 8} y={yP + CH / 2 + 5} textAnchor="end" fontSize={13} className="svg-muted" fontFamily="var(--font-mono)">
          p
        </text>
        {[...s.t].map((ch, c) => (
          <RoleBox key={`t${c}`} x={LEFT + c * CW + 1} y={yT} w={CW - 2} h={CH - 2} rx={3} role={tRole(c)} text={ch} fontSize={ch === '#' ? 10 : 14} />
        ))}
        {s.p.map((v, c) => (
          <RoleBox key={`p${c}`} x={LEFT + c * CW + 1} y={yP} w={CW - 2} h={CH - 2} rx={3} role={pRole(c)} text={v === null ? '·' : v} fontSize={12} />
        ))}
        {s.r >= 0 && <Bracket from={s.l} to={s.r} y={yB} label={`hộp [${s.l}, ${s.r}]`} />}
        {a === 'guong' && <Bracket from={s.mirror - k} to={s.mirror + k} y={yB + 26} label={`gương j = ${s.mirror}`} dashed />}
        {a === 'mo-rong' && <Bracket from={i - k} to={i + k} y={yB + 26} label={`bán kính ${k}`} dashed />}
      </svg>
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">Dài nhất: </span>
          <span className="font-mono font-bold">{bestText}</span>
        </div>
        <div>
          <span className="text-muted">Số đoạn đối xứng: </span>
          <span className="font-mono font-bold">{s.cnt}</span>
        </div>
      </div>
    </div>
  );
}
