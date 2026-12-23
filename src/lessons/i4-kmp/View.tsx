import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { RoleBox } from '../../renderers/RoleBox';
import type { I4Input, I4State } from './trace';

const CW = 30;
const CH = 34;
const LEFT = 28;
const TOP = 22;

function PiTable({ s, phaseStep }: { s: I4State; phaseStep: string }) {
  const m = s.p.length;
  const roles = new Map<string, Role>();
  if (s.phase === 'pi') {
    const piI = s.pi[s.i];
    if (phaseStep === 'pi' && piI) {
      for (let q = 0; q < piI; q++) roles.set(`0,${q}`, 'da-chot');
      for (let q = s.i - piI + 1; q <= s.i; q++) roles.set(`0,${q}`, 'da-chot');
    }
    roles.set(`0,${s.i}`, s.bad ? 'loai' : 'dang-xet');
    if (s.k >= 0) roles.set(`0,${s.k}`, s.bad ? 'loai' : 'so-sanh');
    roles.set(`1,${s.i}`, 'dang-xet');
  }
  if (s.used >= 0) roles.set(`1,${s.used}`, 'so-sanh');
  return (
    <GridView
      values={[[...s.p], s.pi.map((x) => (x === null ? '·' : String(x)))]}
      roles={roles}
      rowHeaders={['P', 'π']}
      colHeaders={Array.from({ length: m }, (_, q) => String(q))}
      cellW={34}
      cellH={30}
      title="Mẫu P và hàm tiền tố π; ô π tô vàng là ô vừa dùng để nhảy"
    />
  );
}

export function I4View({ step }: ViewProps<I4Input, I4State, undefined>) {
  const s = step.state;
  if (!s.p) return <p className="text-sm">{step.message}</p>;
  if (s.phase === 'pi') {
    return (
      <div className="space-y-3">
        <p className="text-sm text-muted">Pha 1: dựng π. So P[i] (xanh) với P[k] (vàng); ô viền dày là tiền tố và hậu tố trùng nhau.</p>
        <PiTable s={s} phaseStep={step.anchor} />
      </div>
    );
  }
  const n = s.t.length;
  const m = s.p.length;
  const showP = s.off >= 0 && s.phase === 'match';
  const cols = Math.max(n, showP ? s.off + m : 0);
  const covered = new Set<number>();
  for (const f of s.found) for (let q = 0; q < m; q++) covered.add(f - 1 + q);
  const full = step.anchor === 'tim-thay';

  const pRole = (q: number): Role => {
    if (full) return 'ket-qua';
    if (q === s.cur) return s.bad ? 'loai' : 'dang-xet';
    if (q < s.ok) return 'da-chot';
    return 'chua-xet';
  };
  const tRole = (c: number): Role => {
    if (showP && c >= s.off && c < s.off + m) {
      const q = c - s.off;
      if (full) return 'ket-qua';
      if (q === s.cur) return s.bad ? 'loai' : 'dang-xet';
      if (q < s.ok) return 'da-chot';
    }
    return covered.has(c) ? 'ket-qua' : 'chua-xet';
  };
  const width = LEFT + cols * CW + 8;
  const height = TOP + CH * 2 + 14;
  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.5 }} role="img" aria-label="Văn bản T và mẫu P đặt ở vị trí đang khớp">
        {Array.from({ length: n }, (_, c) => (
          <text key={c} x={LEFT + c * CW + CW / 2} y={TOP - 8} textAnchor="middle" fontSize={10} className={c === s.i ? '' : 'svg-muted'} fontWeight={c === s.i ? 700 : 400} fontFamily="var(--font-mono)">
            {c === s.i ? 'i' : c}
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
            {[...s.p].map((ch, q) => (
              <RoleBox key={`p${q}`} x={LEFT + (s.off + q) * CW + 1} y={TOP + CH + 10} w={CW - 2} h={CH - 2} rx={3} role={pRole(q)} text={ch} fontSize={14} />
            ))}
          </>
        )}
      </svg>
      <PiTable s={s} phaseStep={step.anchor} />
      <div className="text-sm">
        <span className="text-muted">Vị trí đã tìm thấy: </span>
        <span className="font-mono font-bold">{s.found.length ? s.found.join(', ') : 'chưa có'}</span>
      </div>
    </div>
  );
}
