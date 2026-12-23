import type { ViewProps } from '../../components/sim-types';
import { RoleBox } from '../../renderers/RoleBox';
import type { C2Input, C2State } from './trace';

export function C2View({ step }: ViewProps<C2Input, C2State, undefined>) {
  const s = step.state;
  const n = Math.max(1, s.n);
  const W = 540;
  const pegW = W / 3;
  const diskH = 24;
  const baseY = 30 + n * (diskH + 2) + 16;
  const H = baseY + 28;
  const top = s.stack[s.stack.length - 1];
  const maxDiskW = pegW - 20;
  const diskW = (d: number) => 30 + ((maxDiskW - 30) * (d - 1)) / Math.max(1, n - 1);
  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[40rem]" role="img" aria-label="Ba cọc và các đĩa">
        {[1, 2, 3].map((p) => {
          const cx = pegW * (p - 1) + pegW / 2;
          const isFrom = top && top.n > 0 && top.from === p;
          const isTo = top && top.n > 0 && top.to === p;
          return (
            <g key={p}>
              <line x1={cx} x2={cx} y1={22} y2={baseY} className="svg-ink-stroke" strokeWidth={4} strokeLinecap="round" />
              <text x={cx} y={H - 6} textAnchor="middle" fontSize={13} className={isFrom || isTo ? 'svg-accent' : 'svg-muted'} fill="currentColor" fontWeight={isFrom || isTo ? 700 : 400}>
                cọc {p}
                {isFrom ? ' (từ)' : isTo ? ' (đến)' : top && top.n > 0 && top.via === p ? ' (trung gian)' : ''}
              </text>
              {s.pegs[p].map((d, k) => {
                const w = diskW(d);
                const moved = s.last && s.last.disk === d && s.last.to === p;
                return <RoleBox key={d} x={cx - w / 2} y={baseY - (k + 1) * (diskH + 2)} w={w} h={diskH} role={moved ? 'ket-qua' : 'chua-xet'} rx={5} text={d} fontSize={14} />;
              })}
            </g>
          );
        })}
        <line x1={6} x2={W - 6} y1={baseY + 1} y2={baseY + 1} className="svg-ink-stroke" strokeWidth={2} />
      </svg>
      <div className="flex flex-wrap gap-3 items-start">
        <div>
          <p className="text-sm text-muted mb-1">Ngăn xếp lời gọi (trên cùng đang chạy)</p>
          <ol className="text-sm font-mono space-y-0.5">
            {[...s.stack].reverse().map((f, k) => (
              <li key={k} className={k === 0 ? 'font-bold svg-accent' : 'text-muted'}>
                hanoi({f.n}, {f.from}→{f.to}, qua {f.via})
              </li>
            ))}
          </ol>
        </div>
        <p className="text-sm">
          Đã chuyển: <b>{s.moves}</b> / {2 ** s.n - 1} bước
        </p>
      </div>
    </div>
  );
}
