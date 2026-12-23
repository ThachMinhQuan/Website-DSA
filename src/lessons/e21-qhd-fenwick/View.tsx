import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView, type Region } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import type { E21Input, E21State } from './trace';

export function E21View({ step }: ViewProps<E21Input, E21State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.a.length) return <p className="text-sm">{step.message}</p>;
  const n = s.a.length;
  const m = s.vals.length;
  const roles = new Map<string, Role>();
  for (let k = 0; k < n; k++) {
    const ra = rm.get(`a:${k}`);
    if (ra) {
      roles.set(`0,${k}`, ra);
      roles.set(`1,${k}`, ra);
    }
    const rd = rm.get(`d:${k}`) ?? (s.dp[k] !== null && k !== s.i ? 'da-chot' : undefined);
    if (rd) roles.set(`2,${k}`, rd);
  }
  const big = Math.max(...s.a.map((x) => String(x).length), ...s.dp.map((x) => (x === null ? 1 : String(x).length)));
  const cellW = Math.max(34, big * 10 + 12);
  // các đoạn hạng mà mỗi nút fw[q] quản lý (chỉ vẽ khi đang hỏi: các đoạn rời nhau, ghép lại đúng 1..r-1)
  const regions: Region[] = s.qNodes.map((q) => ({ from: q - (q & -q), to: q - 1, label: `fw[${q}]` }));
  const fwRoles: (Role | undefined)[] = Array.from({ length: m }, (_, k) => rm.get(`f:${k + 1}`));
  return (
    <div className="space-y-3">
      <GridView
        values={[s.a.map(String), s.rank.map(String), s.dp.map((x) => (x === null ? '' : String(x)))]}
        roles={roles}
        rowHeaders={['a', 'hạng', 'dp']}
        colHeaders={s.a.map((_, k) => String(k + 1))}
        cellW={cellW}
        cellH={30}
        title="Dãy a, hạng của từng giá trị sau khi nén, và dp"
      />
      <p className="text-sm text-muted">Hạng: thứ tự của giá trị trong dãy đã sắp và bỏ trùng ({s.vals.join(' < ')}).</p>
      {s.mode === 'fenwick' && (
        <div>
          <ArrayView
            values={s.fw.slice(1).map(String)}
            roles={fwRoles}
            regions={regions}
            indexLabel={(k) => `${k + 1}`}
            cell={m > 12 ? 38 : 44}
            maxScale={1.1}
            title="Cây Fenwick fw[1..m] theo hạng"
          />
          <p className="text-sm text-muted">fw[r] giữ max dp của các hạng từ r − lowbit(r) + 1 đến r. Số dưới ô là hạng.</p>
        </div>
      )}
    </div>
  );
}
