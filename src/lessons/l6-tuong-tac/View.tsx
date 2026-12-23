import type { ViewProps } from '../../components/sim-types';
import type { L6Input, L6State } from './trace';

const W = 520;
const H = 230;
const PAD = 16;
const BASE = H - 34;

export function L6View({ step }: ViewProps<L6Input, L6State, undefined>) {
  const s = step.state;
  if (s.phase === 'none') return <p className="text-sm">{step.message}</p>;
  const n = s.a.length - 1;
  const known = new Set(s.known);
  const mx = Math.max(...s.a.slice(1));
  const cw = (W - 2 * PAD) / n;
  const hOf = (v: number) => (v / mx) * (BASE - 26);
  return (
    <div className="flex flex-wrap gap-4">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W * 1.2, flex: '1 1 360px' }} role="img" aria-label="Dãy độ cao bị giấu, các vị trí đã hỏi và đoạn còn chứa đỉnh">
        {s.lo >= 1 && (
          <rect x={PAD + (s.lo - 1) * cw} y={6} width={(s.hi - s.lo + 1) * cw} height={BASE - 6} className="rb rb-so-sanh" style={{ fillOpacity: 0.25, strokeOpacity: 0.5 }} rx={4} />
        )}
        {s.a.slice(1).map((v, k) => {
          const i = k + 1;
          const x = PAD + k * cw + 3;
          const w = Math.max(4, cw - 6);
          const out = i < s.lo || i > s.hi;
          const isMid = i === s.mid || i === s.mid + 1;
          const done = s.answer === i;
          if (!known.has(i) && !done)
            return (
              <g key={i} opacity={out ? 0.35 : 0.8}>
                <rect x={x} y={BASE - 22} width={w} height={22} rx={3} className="rb rb-chua-xet" style={{ strokeDasharray: '3 3' }} />
                <text x={x + w / 2} y={BASE - 7} textAnchor="middle" fontSize={12} className="svg-muted">
                  ?
                </text>
                <text x={x + w / 2} y={BASE + 14} textAnchor="middle" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
                  {i}
                </text>
              </g>
            );
          const role = done ? 'ket-qua' : isMid ? 'dang-xet' : out ? 'loai' : 'da-chot';
          return (
            <g key={i}>
              <rect x={x} y={BASE - hOf(v)} width={w} height={hOf(v)} rx={3} className={`rb rb-${role}`} />
              <text x={x + w / 2} y={BASE - hOf(v) - 5} textAnchor="middle" fontSize={n > 12 ? 9 : 11} fill="currentColor" fontFamily="var(--font-mono)">
                {v}
              </text>
              <text x={x + w / 2} y={BASE + 14} textAnchor="middle" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)" fontWeight={isMid ? 700 : 400}>
                {i}
              </text>
            </g>
          );
        })}
        <line x1={PAD} x2={W - PAD} y1={BASE} y2={BASE} stroke="currentColor" strokeOpacity={0.4} />
        {s.mid > 0 && (
          <text x={PAD + (s.mid - 0.5) * cw + cw / 2} y={BASE + 28} textAnchor="middle" fontSize={11} fontWeight={700} className="svg-accent">
            mid, mid+1
          </text>
        )}
      </svg>
      <div className="min-w-32 space-y-1 text-sm">
        <p className="text-muted">
          Câu hỏi đã gửi ({s.log.filter((l) => l.startsWith('?')).length}/{s.limit})
        </p>
        <pre className="max-h-52 overflow-auto rounded border p-2 font-mono text-xs">{s.log.length ? s.log.join('\n') : '(chưa có)'}</pre>
      </div>
      <p className="w-full text-xs text-muted">Cột "?" là độ cao chưa biết: chương trình chỉ thấy những gì đã hỏi. Vùng vàng là đoạn [lo, hi] còn chứa đỉnh. Cột đỏ: đỉnh tìm được.</p>
    </div>
  );
}
