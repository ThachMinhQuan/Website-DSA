import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { B10Input, B10State } from './trace';

export function B10View({ step }: ViewProps<B10Input, B10State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const isBuilt = (i: number, j: number) => i >= 1 && i <= s.n && j >= 1 && j <= s.m && (i - 1) * s.m + j <= s.built;
  const dRoles = new Map<string, Role>();
  s.D.forEach((row, i) => row.forEach((_, j) => dRoles.set(`${i},${j}`, rm.get(`D:${i},${j}`) ?? (isBuilt(i, j) ? 'da-chot' : 'chua-xet'))));
  const aVals: string[][] = [];
  const aRoles = new Map<string, Role>();
  for (let i = 1; i <= s.n; i++) {
    const row: string[] = [];
    for (let j = 1; j <= s.m; j++) {
      const inRect = s.op !== null && s.op[0] <= i && i <= s.op[2] && s.op[1] <= j && j <= s.op[3];
      if (inRect) {
        const v = s.op![4];
        row.push(v >= 0 ? `+${v}` : String(v));
        aRoles.set(`${i - 1},${j - 1}`, 'dang-xet');
      } else if (isBuilt(i, j)) {
        row.push(String(s.D[i][j]));
        aRoles.set(`${i - 1},${j - 1}`, rm.get(`A:${i},${j}`) ?? 'da-chot');
      } else {
        row.push('');
        aRoles.set(`${i - 1},${j - 1}`, 'chua-xet');
      }
    }
    aVals.push(row);
  }
  const width = Math.max(2, ...s.D.flat().map((v) => String(v).length));
  const cellW = Math.max(38, width * 9 + 14);
  return (
    <div className="grid gap-3 sm:grid-cols-2 items-start">
      <div className="min-w-0">
        <p className="text-sm text-muted mb-1">
          Mảng hiệu D (thêm hàng {s.n + 1}, cột {s.m + 1}){s.phase === 'mark' ? ': viền dày là dấu cộng, chấm mờ là dấu trừ' : ': ô xanh đã thành giá trị thật'}
        </p>
        <GridView
          values={s.D.map((r) => r.map(String))}
          roles={dRoles}
          rowHeaders={s.D.map((_, i) => String(i))}
          colHeaders={s.D[0].map((_, j) => String(j))}
          cellW={cellW}
          cellH={34}
          title="Mảng hiệu D"
        />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted mb-1">{s.phase === 'mark' ? `Vùng của cập nhật ${s.opIndex + 1} trên lưới thật` : 'Lưới thật, hiện dần khi cộng dồn'}</p>
        <GridView
          values={aVals}
          roles={aRoles}
          rowHeaders={aVals.map((_, i) => String(i + 1))}
          colHeaders={aVals[0].map((_, j) => String(j + 1))}
          cellW={cellW}
          cellH={34}
          title="Lưới thật"
        />
      </div>
    </div>
  );
}
