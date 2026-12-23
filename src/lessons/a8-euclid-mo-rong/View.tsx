import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { A8Input, A8State } from './trace';

export function A8View({ step }: ViewProps<A8Input, A8State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const roles = new Map<string, Role>();
  s.rows.forEach((_, k) => {
    const r = rm.get(`r:${k}`);
    if (r) for (let c = 0; c < 5; c++) roles.set(`${k},${c}`, r);
  });
  const widest = Math.max(4, ...s.rows.flatMap((r) => [r.a, r.b, r.x ?? 0, r.y ?? 0].map((v) => String(v).length)));
  return (
    <div>
      <p className="font-mono text-sm mb-2">
        Tìm x với {s.A}·x ≡ 1 (mod {s.M}){s.ans !== null && <b> · x = {s.ans}</b>}
        {s.phase === 'xong' && s.ans === null && <b> · không tồn tại</b>}
      </p>
      {s.rows.length > 0 ? (
        <GridView
          title="Bảng các tầng đệ quy: đi xuống ghi a, b, a/b; quay lui điền x, y"
          colHeaders={['a', 'b', 'a / b', 'x', 'y']}
          rowHeaders={s.rows.map((_, k) => `tầng ${k}`)}
          values={s.rows.map((r) => [String(r.a), String(r.b), r.q === null ? '–' : String(r.q), r.x === null ? '?' : String(r.x), r.y === null ? '?' : String(r.y)])}
          roles={roles}
          cellW={Math.min(130, widest * 10 + 22)}
          cellH={32}
        />
      ) : (
        <p className="text-muted text-sm">Chưa gọi hàm.</p>
      )}
      <p className="text-sm text-muted mt-1">Mỗi hàng thỏa a·x + b·y = gcd. Hàng cuối có b = 0; các hàng phía trên được điền từ dưới lên.</p>
    </div>
  );
}
