import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import { RoleBox } from '../../renderers/RoleBox';
import type { D6Input, D6State } from './trace';

export function D6View({ step }: ViewProps<D6Input, D6State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const maxLen = Math.max(1, ...s.arr.map((x) => x.length));
  const cell = Math.min(96, Math.max(48, 16 + maxLen * 11));
  const p = s.pair;
  const W = 420;
  return (
    <div className="space-y-3">
      {s.arr.length > 0 && (
        <div className="min-w-0">
          <ArrayView
            values={s.arr}
            roles={s.arr.map((_, k) => rm.get(`a:${k}`) ?? (k <= s.sortedTo && s.result === null ? 'da-chot' : undefined))}
            regions={s.result === null && s.sortedTo > 0 ? [{ from: 0, to: s.sortedTo, label: 'đã xếp' }] : []}
            cell={cell}
            maxScale={1.2}
            title="Dãy số đang được sắp"
          />
        </div>
      )}
      {p && s.mode === 'ghep' && (
        <svg viewBox={`0 0 ${W} 56`} width="100%" style={{ maxWidth: W * 1.2 }} role="img" aria-label={`So ${p.x + p.y} với ${p.y + p.x}`}>
          <RoleBox x={4} y={8} w={190} h={40} rx={6} role={p.first === p.x ? 'ket-qua' : 'loai'} text={`${p.x} | ${p.y}`} sub={p.x + p.y} fontSize={14} />
          <text x={W / 2} y={34} textAnchor="middle" fontSize={16} className="svg-muted">
            {p.x + p.y > p.y + p.x ? '>' : p.x + p.y < p.y + p.x ? '<' : '='}
          </text>
          <RoleBox x={W - 194} y={8} w={190} h={40} rx={6} role={p.first === p.y && p.x + p.y !== p.y + p.x ? 'ket-qua' : 'loai'} text={`${p.y} | ${p.x}`} sub={p.y + p.x} fontSize={14} />
        </svg>
      )}
      {s.result !== null && (
        <p className="text-sm">
          Kết quả: <span className="font-mono text-base break-all">{s.result}</span>
          {s.best !== null && s.best !== s.result && (
            <>
              ; số lớn nhất thật sự:{' '}<span className="font-mono text-base break-all">{s.best}</span>
            </>
          )}
        </p>
      )}
    </div>
  );
}
