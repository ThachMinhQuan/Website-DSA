import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { ArrowMarkers, RoleBox } from '../../renderers/RoleBox';
import { opText, type F1Input, type F1State } from './trace';

const BW = 44;
const BH = 34;
const GAP = 22;
const Y = 66;

export function F1View({ step }: ViewProps<F1Input, F1State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  // hàng hiện tại: lính canh 0, các người theo nxt, rồi lính canh 0 (vòng lại)
  const slots = [0, ...s.order, -1];
  const W = 10 + slots.length * (BW + GAP);
  const xAt = (k: number) => 10 + k * (BW + GAP);
  const pos = new Map<number, [number, number]>();
  slots.forEach((v, k) => pos.set(v, [xAt(k), Y]));
  if (s.lifted) pos.set(s.lifted, [xAt(Math.max(1, Math.floor(slots.length / 2))) - BW / 2, 6]);
  const roleOf = (v: number): Role | undefined => rm.get(`n:${v === -1 ? 0 : v}`);
  const removed = new Set<number>();
  for (let v = 1; v <= s.n; v++) if (!s.order.includes(v) && v !== s.lifted) removed.add(v);
  const gRoles = new Map<string, Role>();
  for (let v = 0; v <= s.n; v++) {
    const r = rm.get(`n:${v}`) ?? (removed.has(v) ? 'loai' : undefined);
    if (r) {
      gRoles.set(`0,${v}`, r);
      gRoles.set(`1,${v}`, r);
    }
  }
  const cols = Array.from({ length: s.n + 1 }, (_, v) => v);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1 text-sm font-mono" aria-label="Danh sách thao tác">
        {s.ops.map((o, k) => (
          <span
            key={k}
            className="px-2 py-0.5 rounded border"
            style={
              k === s.op
                ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' }
                : { opacity: k < s.op ? 0.5 : 1, borderColor: 'var(--r-chua-xet-s)' }
            }
          >
            {opText(o)}
          </span>
        ))}
        {s.ops.length === 0 && <span className="text-muted">không có thao tác</span>}
      </div>
      <svg viewBox={`0 0 ${W} ${Y + BH + 14}`} className="w-full" style={{ maxWidth: W * 1.1 }} role="img" aria-label="Hàng người nối bằng con trỏ nxt">
        <ArrowMarkers prefix="f1" />
        {slots.slice(0, -1).map((v, k) => {
          const [x1] = pos.get(v) as [number, number];
          const x2 = xAt(k + 1);
          return <line key={`e${k}`} x1={x1 + BW + 2} y1={Y + BH / 2} x2={x2 - 3} y2={Y + BH / 2} className="svg-line" strokeWidth={1.4} markerEnd="url(#f1-chua-xet)" />;
        })}
        {slots.map((v) => {
          const [x, y] = pos.get(v) as [number, number];
          return <RoleBox key={v === -1 ? 'tail' : v} x={x} y={y} w={BW} h={BH} rx={6} role={v <= 0 ? roleOf(v) ?? 'chua-xet' : roleOf(v)} text={v <= 0 ? '0' : v} sub={v <= 0 ? 'canh' : undefined} fontSize={14} />;
        })}
        {s.lifted > 0 &&
          (() => {
            const [x, y] = pos.get(s.lifted) as [number, number];
            return <RoleBox key={s.lifted} x={x} y={y} w={BW} h={BH} rx={6} role={roleOf(s.lifted) ?? 'dang-xet'} text={s.lifted} sub="nhấc ra" fontSize={14} />;
          })()}
      </svg>
      <GridView
        values={[cols.map((v) => String(s.nxt[v])), cols.map((v) => String(s.prv[v]))]}
        roles={gRoles}
        rowHeaders={['nxt', 'prv']}
        colHeaders={cols.map(String)}
        cellW={34}
        cellH={28}
        title="Hai mảng con trỏ nxt và prv"
      />
      <p className="text-sm text-muted">Cột v: nxt[v] là người đứng ngay sau v, prv[v] là người ngay trước (0 là lính canh). Cột mờ: người đã rời hàng, con trỏ của họ không còn được dùng.</p>
    </div>
  );
}
