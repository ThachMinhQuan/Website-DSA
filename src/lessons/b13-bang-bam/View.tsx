import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrowMarkers, RoleBox } from '../../renderers/RoleBox';
import type { B13Input, B13State } from './trace';

const OP_NAME = ['', 'thêm', 'xóa', 'hỏi'];

export function B13View({ step }: ViewProps<B13Input, B13State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const rowH = 38;
  const headW = 46;
  const nodeW = 50;
  const gap = 22;
  const longest = Math.max(1, ...s.buckets.map((b) => b.length));
  const W = Math.max(360, 70 + headW + longest * (nodeW + gap) + 10);
  const H = s.M * rowH + 10;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-sm font-mono" aria-label="Danh sách thao tác">
        {s.ops.map(([t, x], i) => (
          <span
            key={i}
            className={`px-2 py-0.5 rounded border ${i === s.cur ? 'border-current font-bold svg-accent' : i < s.cur || s.cur < 0 ? 'border-line text-muted' : 'border-line'}`}
          >
            {OP_NAME[t]} {x}
          </span>
        ))}
      </div>
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label={`Bảng băm ${s.M} ô, mỗi ô một chuỗi khóa`}>
          <ArrowMarkers prefix="b13" />
          {s.buckets.map((b, h) => {
            const y = 5 + h * rowH;
            return (
              <g key={h}>
                <text x={22} y={y + rowH / 2 + 4} textAnchor="end" fontSize={12} className="svg-muted">
                  ô {h}
                </text>
                <RoleBox x={30} y={y + 4} w={headW} h={rowH - 10} role={rm.get(`b:${h}`) ?? 'chua-xet'} rx={4} text={b.length ? '•' : '∅'} fontSize={14} />
                {b.map((v, i) => {
                  const x = 30 + headW + gap + i * (nodeW + gap);
                  return (
                    <g key={i}>
                      <line x1={x - gap} x2={x - 3} y1={y + rowH / 2 - 1} y2={y + rowH / 2 - 1} className="svg-line" stroke="currentColor" markerEnd="url(#b13-chua-xet)" />
                      <RoleBox x={x} y={y + 4} w={nodeW} h={rowH - 10} role={rm.get(`n:${h},${i}`) ?? 'chua-xet'} rx={4} text={String(v)} fontSize={14} />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
      <p className="text-sm">
        Đã in: <b className="font-mono">{s.answers.length ? s.answers.join(' ') : '(chưa có)'}</b>
      </p>
    </div>
  );
}
