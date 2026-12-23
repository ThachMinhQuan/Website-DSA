import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { B9Input, B9State } from './trace';

export function B9View({ step }: ViewProps<B9Input, B9State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const aRoles = new Map<string, Role>();
  s.a.forEach((row, i) => row.forEach((_, j) => aRoles.set(`${i},${j}`, rm.get(`a:${i},${j}`) ?? 'chua-xet')));
  const pRoles = new Map<string, Role>();
  s.P.forEach((row, i) => row.forEach((v, j) => pRoles.set(`${i},${j}`, rm.get(`P:${i},${j}`) ?? (v === null ? 'chua-xet' : i === 0 || j === 0 ? 'chua-xet' : 'da-chot'))));
  const big = Math.max(2, ...s.P.flat().map((v) => String(v ?? '').length));
  return (
    <div className="grid gap-3 sm:grid-cols-2 items-start">
      <div className="min-w-0">
        <p className="text-sm text-muted mb-1">Lưới a (hàng, cột đánh số từ 1)</p>
        <GridView
          values={s.a.map((r) => r.map(String))}
          roles={aRoles}
          rowHeaders={s.a.map((_, i) => String(i + 1))}
          colHeaders={s.a[0].map((_, j) => String(j + 1))}
          cellW={40}
          cellH={34}
          title="Lưới a"
        />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted mb-1">
          Bảng P{s.phase === 'query' ? ': viền dày cộng, gạch trừ, viền gạch cộng lại' : ': viền gạch cộng, chấm mờ trừ'}
        </p>
        <GridView
          values={s.P.map((r) => r.map((v) => (v === null ? '' : String(v))))}
          roles={pRoles}
          rowHeaders={s.P.map((_, i) => String(i))}
          colHeaders={s.P[0].map((_, j) => String(j))}
          cellW={Math.max(40, big * 9 + 14)}
          cellH={34}
          title="Bảng cộng dồn P"
        />
      </div>
      {s.answers.length > 0 && (
        <p className="font-mono text-[0.95rem] sm:col-span-2">
          Đáp án đã có: <b>{s.answers.join(', ')}</b>
        </p>
      )}
    </div>
  );
}
