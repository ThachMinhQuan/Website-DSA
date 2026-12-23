import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import { ArrowMarkers, RoleBox } from '../../renderers/RoleBox';
import { bin, type E26Input, type E26State } from './trace';

const BW = 58;
const BH = 36;

/** Vị trí đỉnh của khối lập phương B chiều (B ≤ 4): bit 0 sang phải, bit 1 lên, bit 2 chéo sau, bit 3 sang khối thứ hai. */
function place(mask: number): [number, number] {
  const b = (k: number) => (mask >> k) & 1;
  return [12 + b(0) * 130 + b(2) * 66 + b(3) * 270, 172 - b(1) * 112 - b(2) * 52];
}

function Cube({ s, rm, F }: { s: E26State; rm: Map<string, Role>; F: number[] }) {
  const N = 1 << s.B;
  const W = s.B >= 4 ? 548 : s.B === 3 ? 278 : 212;
  const H = s.B >= 3 ? 218 : s.B === 2 ? 130 : 50;
  const yOff = s.B >= 3 ? 0 : s.B === 2 ? -52 : -164;
  const edges: { u: number; v: number; bit: number }[] = [];
  for (let m = 0; m < N; m++) for (let k = 0; k < s.B; k++) if ((m >> k) & 1) edges.push({ u: m ^ (1 << k), v: m, bit: k });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxWidth: s.B >= 4 ? 560 : 320 }} role="img" aria-label="Khối lập phương các mask">
      <ArrowMarkers prefix="e26" />
      {edges.map(({ u, v, bit }) => {
        const [x1, y1] = place(u);
        const [x2, y2] = place(v);
        const r = rm.get(`e:${u},${v}`);
        const cur = s.phase === 'cong' && bit === s.b;
        // rút ngắn để mũi tên không chui vào hộp
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy) || 1;
        const sh = 26;
        return (
          <line
            key={`${u}-${v}`}
            x1={x1 + BW / 2 + (dx / len) * sh}
            y1={y1 + BH / 2 + yOff + (dy / len) * sh}
            x2={x2 + BW / 2 - (dx / len) * sh}
            y2={y2 + BH / 2 + yOff - (dy / len) * sh}
            className={r ? `re re-${r} anim` : 'svg-line'}
            strokeWidth={r ? 2.6 : cur ? 1.6 : 1}
            strokeOpacity={r || cur ? 1 : 0.35}
            markerEnd={r || cur ? `url(#e26-${r ?? 'chua-xet'})` : undefined}
          />
        );
      })}
      {Array.from({ length: N }, (_, m) => {
        const [x, y] = place(m);
        const role = rm.get(`g:${s.phase === 'ghep' || s.phase === 'xong' ? s.B : s.phase === 'dem' ? 0 : s.b + 1},${m}`) ?? (F[m] > 0 ? 'da-chot' : undefined);
        return <RoleBox key={m} x={x} y={y + yOff} w={BW} h={BH} rx={6} role={role} text={bin(m, s.B)} sub={`F=${F[m]}`} fontSize={12} />;
      })}
    </svg>
  );
}

export function E26View({ step }: ViewProps<E26Input, E26State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.a.length) return <p className="text-sm">{step.message}</p>;
  const N = 1 << s.B;
  const masks = Array.from({ length: N }, (_, m) => m);
  let cur = 0;
  s.layers.forEach((l, k) => {
    if (l) cur = k;
  });
  const F = s.layers[cur] as number[];
  const roles = new Map<string, Role>();
  s.layers.forEach((_, r) =>
    masks.forEach((m) => {
      const x = rm.get(`g:${r},${m}`);
      if (x) roles.set(`${r},${m}`, x);
    }),
  );
  const arrows: { from: [number, number]; to: [number, number]; role?: Role }[] = [];
  if (step.anchor === 'cong' && s.mask >= 0) arrows.push({ from: [s.b, s.mask ^ (1 << s.b)], to: [s.b + 1, s.mask], role: 'dang-xet' });
  const aRoles: (Role | undefined)[] = s.a.map((_, t) => rm.get(`a:${t}`));
  return (
    <div className="space-y-3">
      <ArrayView values={s.a.map((x) => bin(x, s.B))} roles={aRoles} indexLabel={(t) => `${s.a[t]}`} cell={s.B > 3 ? 50 : 44} maxScale={1.1} title="Dãy a (viết nhị phân, số dưới là giá trị thập phân)" />
      <Cube s={s} rm={rm} F={F} />
      <p className="text-sm text-muted">Mỗi đỉnh là một mask; cạnh nối hai mask khác nhau đúng một bit. Bước lan bit b đẩy giá trị dọc các cạnh của bit b (mũi tên), từ mask có bit b tắt sang mask có bit b bật.</p>
      <GridView
        values={s.layers.map((l) => masks.map((m) => (l ? String(l[m]) : '')))}
        roles={roles}
        arrows={arrows}
        rowHeaders={s.layers.map((_, r) => (r === 0 ? 'đếm' : `bit ${r - 1}`))}
        colHeaders={masks.map((m) => bin(m, s.B))}
        cellW={s.B >= 4 ? 40 : 46}
        cellH={28}
        title="F sau từng bước lan bit"
      />
      <p className="text-sm text-muted">Hàng "bit b": F sau khi đã lan các bit 0..b. Hàng cuối: F[mask] = số phần tử là tập con của mask.</p>
    </div>
  );
}
