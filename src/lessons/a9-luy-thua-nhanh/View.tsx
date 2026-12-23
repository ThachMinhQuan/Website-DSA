import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import type { A9Input, A9State } from './trace';

export function A9View({ step }: ViewProps<A9Input, A9State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const L = s.bits.length;
  // vẽ bit cao bên trái như cách viết số nhị phân
  const order = Array.from({ length: L }, (_, t) => L - 1 - t);
  return (
    <div>
      <p className="font-mono text-sm mb-1">
        {s.A}^{s.B} mod {s.M}
        {s.done && <b> = {s.res}</b>}
      </p>
      {L > 0 ? (
        <>
          <p className="text-sm mb-1">b viết ở cơ số 2 (chỉ số bit ghi dưới ô)</p>
          <ArrayView values={order.map((i) => s.bits[i])} roles={order.map((i) => rm.get(`b:${i}`))} indexLabel={(t) => String(order[t])} cell={L > 30 ? 22 : L > 16 ? 30 : 40} title={`Các bit của ${s.B}`} />
        </>
      ) : (
        <p className="text-sm text-muted">b = 0 không có bit nào bằng 1: kết quả là 1 mod m.</p>
      )}
      {s.rows.length > 0 && (
        <div className="mt-3">
          <GridView
            title="Các vòng lặp đã xong"
            colHeaders={['k', 'bit', 'a^(2^k)', 'res']}
            values={s.rows.slice(-8).map((r) => [String(r.k), String(r.bit), r.pw, r.res])}
            cellW={Math.max(56, Math.max(...s.rows.map((r) => Math.max(r.pw.length, r.res.length))) * 10 + 18)}
            cellH={30}
          />
          {s.rows.length > 8 && <p className="text-sm text-muted">Chỉ hiện 8 vòng gần nhất.</p>}
        </div>
      )}
    </div>
  );
}
