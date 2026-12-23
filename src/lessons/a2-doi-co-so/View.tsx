import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import { DIGITS, type A2Input, type A2State } from './trace';

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const sup = (k: number) =>
  String(k)
    .split('')
    .map((c) => SUP[c])
    .join('');

export function A2View({ step }: ViewProps<A2Input, A2State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const L = s.s.length;
  const rowRoles = new Map<string, Role>();
  s.rows.forEach((_, k) => {
    const r = rm.get(`r:${k}`);
    if (r) for (let c = 0; c < 4; c++) rowRoles.set(`${k},${c}`, r);
  });
  return (
    <div className="grid gap-4 md:grid-cols-2 items-start">
      <div>
        <p className="text-sm mb-1">
          Pha 1: đọc <span className="font-mono font-bold">{s.s}</span> ở cơ số {s.b1}, mỗi ô ghi trọng số bên dưới
        </p>
        <ArrayView
          values={s.s.split('')}
          roles={s.s.split('').map((_, i) => rm.get(`s:${i}`))}
          indexLabel={(i) => `${s.b1}${sup(L - 1 - i)}`}
          cell={L > 12 ? 34 : 44}
          title={`Các chữ số của ${s.s}`}
        />
        <p className="font-mono text-lg mt-2">
          x = <b>{s.x}</b>
        </p>
        {s.phase === 'd' && (
          <div className="mt-3">
            <p className="text-sm mb-1">
              Xâu res, các chữ số theo thứ tự lấy được{s.reversed ? ' (đã đảo)' : ''}
            </p>
            <ArrayView values={s.res} roles={s.res.map((_, k) => rm.get(`o:${k}`))} cell={s.res.length > 14 ? 28 : 40} title={`Kết quả ${s.res.join('')}`} />
          </div>
        )}
      </div>
      <div>
        <p className="text-sm mb-1">Pha 2: chia liên tiếp cho {s.b2}</p>
        {s.rows.length ? (
          <GridView
            title="Bảng chia lấy dư"
            colHeaders={['x', `x / ${s.b2}`, `x mod ${s.b2}`, 'chữ số']}
            values={s.rows.map((r) => [r.x, r.q, String(r.r), DIGITS[r.r]])}
            roles={rowRoles}
            cellW={s.rows[0].x.length > 7 ? 104 : 72}
            cellH={34}
          />
        ) : (
          <p className="text-muted text-sm">Chưa có dòng nào.</p>
        )}
      </div>
    </div>
  );
}
