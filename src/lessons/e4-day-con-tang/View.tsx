import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import type { E4Input, E4State } from './trace';

export function E4View({ step }: ViewProps<E4Input, E4State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.a.length) return <p className="text-sm">Độ dài dãy con tăng dài nhất: {step.vars['độ dài']}</p>;
  const n = s.a.length;
  const roles = new Map<string, Role>();
  for (let j = 0; j < n; j++) {
    const r = rm.get(`a:${j}`) ?? (s.dp[j] !== null ? 'da-chot' : undefined);
    if (r) {
      roles.set(`0,${j}`, r);
      if (s.dp[j] !== null) roles.set(`1,${j}`, r);
    }
  }
  return (
    <div className="space-y-3">
      <div className="min-w-0">
        <GridView
          values={[s.a.map(String), s.dp.map((v) => (v === null ? '' : String(v)))]}
          roles={roles}
          rowHeaders={['a', 'dp']}
          colHeaders={s.a.map((_, j) => String(j + 1))}
          cellW={n > 14 ? 36 : 44}
          title="Dãy a và dp (độ dài dãy tăng dài nhất kết thúc tại đó)"
        />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted mb-1">tails[k]: đuôi nhỏ nhất của một dãy tăng dài k + 1 (luôn tăng ngặt)</p>
        <ArrayView
          values={s.tails}
          roles={s.tails.map((_, k) => rm.get(`t:${k}`))}
          pointers={s.k >= 0 ? [{ index: s.k, label: 'k' }] : []}
          indexLabel={(k) => String(k)}
          cell={44}
          maxScale={1.2}
          title="Mảng tails"
        />
      </div>
    </div>
  );
}
