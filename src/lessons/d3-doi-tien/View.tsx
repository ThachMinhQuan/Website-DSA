import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { INF, type D3Input, type D3State } from './trace';

const PER_ROW = 10;

export function D3View({ step }: ViewProps<D3Input, D3State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.dp.length) return <p className="text-sm">Mệnh giá: {s.coins.join(', ')}. Tham lam: {s.greedy}.</p>;

  // Bảng mệnh giá: hàng 1 mệnh giá, hàng 2 số đồng tham lam lấy
  const coinRoles = new Map<string, Role>();
  s.coins.forEach((_, j) => {
    const r = rm.get(`c:${j}`);
    if (r) {
      coinRoles.set(`0,${j}`, r);
      coinRoles.set(`1,${j}`, r);
    } else if (s.greedy !== null && s.take[j] > 0) {
      coinRoles.set(`1,${j}`, 'da-chot');
    }
  });
  const takeRow = s.coins.map((_, j) => (s.ci >= 0 && j > s.ci) || (s.greedy === null && s.ci < 0) ? '' : String(s.take[j]));

  // Bảng dp: mỗi hàng PER_ROW ô
  const S = s.dp.length - 1;
  const rows = Math.ceil((S + 1) / PER_ROW);
  const dpVals: string[][] = [];
  const dpRoles = new Map<string, Role>();
  const rowHeaders: string[] = [];
  for (let r = 0; r < rows; r++) {
    const row: string[] = [];
    rowHeaders.push(String(r * PER_ROW));
    for (let c = 0; c < PER_ROW; c++) {
      const v = r * PER_ROW + c;
      if (v > S) break;
      const d = s.dp[v];
      row.push(d < 0 ? '' : d >= INF ? '∞' : String(d));
      const role = rm.get(`d:${v}`);
      if (role) dpRoles.set(`${r},${c}`, role);
      else if (d >= 0 && s.phase !== 'tham-lam') dpRoles.set(`${r},${c}`, 'da-chot');
    }
    dpVals.push(row);
  }
  const colHeaders = Array.from({ length: Math.min(PER_ROW, S + 1) }, (_, c) => `+${c}`);

  return (
    <div className="space-y-3">
      <div className="min-w-0">
        <GridView
          values={[s.coins.map(String), takeRow]}
          roles={coinRoles}
          rowHeaders={['mệnh giá', 'tham lam']}
          cellW={44}
          title="Mệnh giá giảm dần và số đồng tham lam lấy"
        />
      </div>
      {s.phase !== 'tham-lam' && (
        <div className="min-w-0">
          <p className="text-sm text-muted mb-1">dp[v]: số đồng ít nhất để đổi đúng v (ô v = hàng + cột)</p>
          <GridView values={dpVals} roles={dpRoles} rowHeaders={rowHeaders} colHeaders={colHeaders} cellW={40} cellH={32} title="Bảng dp theo số tiền v" />
        </div>
      )}
      {s.greedyAt && (
        <p className="text-sm">
          Tham lam theo từng v:{' '}
          <span className="font-mono">
            {s.greedyAt
              .map((g, v) => ({ g, v }))
              .filter(({ g, v }) => s.dp[v] < INF && (g < 0 || g > s.dp[v]))
              .slice(0, 8)
              .map(({ g, v }) => `v=${v}: ${g < 0 ? 'bế tắc' : g} so với ${s.dp[v]}`)
              .join('; ') || 'luôn đúng với mọi v ≤ S'}
          </span>
        </p>
      )}
    </div>
  );
}
