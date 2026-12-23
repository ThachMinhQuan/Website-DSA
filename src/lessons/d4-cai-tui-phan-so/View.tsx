import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { RoleBox } from '../../renderers/RoleBox';
import { frac, type D4Input, type D4State } from './trace';

export function D4View({ step }: ViewProps<D4Input, D4State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.items.length) return <p className="text-sm">Giá trị: {step.vars['giá trị']}{s.best !== null ? ` (cách đúng: ${s.best})` : ''}</p>;

  const roles = new Map<string, Role>();
  s.items.forEach((it, c) => {
    const r = rm.get(`i:${it.id}`) ?? (it.done ? (it.tp > 0 ? 'da-chot' : 'loai') : s.rest === 0 && s.cur < 0 ? 'loai' : undefined);
    if (r) for (let row = 0; row < 4; row++) roles.set(`${row},${c}`, r);
  });
  const values = [
    s.items.map((it) => String(it.v)),
    s.items.map((it) => String(it.w)),
    s.items.map((it) => (it.v / it.w).toFixed(2).replace(/\.?0+$/, '')),
    s.items.map((it) => (!it.done ? '' : it.tq === 1 ? (it.tp ? 'trọn' : '0') : frac(it.tp, it.tq))),
  ];

  // Thanh túi: mỗi món chiếm đoạn bằng khối lượng đã lấy
  const W = 540;
  const left = 8;
  const barW = W - 2 * left;
  const scale = barW / s.cap;
  let x = left;
  const segs = s.items
    .filter((it) => it.done && it.tp > 0)
    .map((it) => {
      const used = it.tq === 1 ? it.w : it.tp;
      const seg = { it, x, w: used * scale };
      x += used * scale;
      return seg;
    });

  return (
    <div className="space-y-3">
      <div className="min-w-0">
        <GridView values={values} roles={roles} rowHeaders={['giá trị', 'khối lg', 'v/w', 'lấy']} colHeaders={s.items.map((it) => `món ${it.id + 1}`)} cellW={52} title="Các món theo thứ tự xét" />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted mb-1">
          Túi (sức chứa {s.cap}, còn trống {s.rest}):
        </p>
        <svg viewBox={`0 0 ${W} 52`} width="100%" style={{ maxWidth: W * 1.2 }} role="img" aria-label="Túi được lấp theo khối lượng các món">
          <rect x={left} y={6} width={barW} height={38} rx={6} fill="none" stroke="currentColor" strokeOpacity={0.35} strokeDasharray="4 3" />
          {segs.map(({ it, x: sx, w }) => (
            <RoleBox key={it.id} x={sx} y={6} w={Math.max(4, w)} h={38} rx={4} role={rm.get(`i:${it.id}`) ?? 'da-chot'} text={w > 34 ? `món ${it.id + 1}` : String(it.id + 1)} sub={w > 60 ? (it.tq === 1 ? `w=${it.w}` : `${it.tp}/${it.tq}`) : undefined} fontSize={12} />
          ))}
        </svg>
      </div>
      {s.best !== null && (
        <p className="text-sm">
          Đã lấy được <b>{frac(s.num, s.den)}</b>; cách đúng (theo v/w) được <b>{s.best}</b>.
        </p>
      )}
    </div>
  );
}
