import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView, type Region } from '../../renderers/ArrayView';
import { RoleBox } from '../../renderers/RoleBox';
import type { B4Input, B4State } from './trace';

/** Cây heap vẽ theo chỉ số mảng: nút i ở tầng ⌊log2(i + 1)⌋, con là 2i + 1 và 2i + 2. */
function HeapTree({ a, size, roles }: { a: number[]; size: number; roles: (string | undefined)[] }) {
  const n = a.length;
  const levels = Math.floor(Math.log2(n)) + 1;
  const W = Math.max(4, 2 ** (levels - 1)) * 52;
  const LH = 62;
  const R = 19;
  const pos = (x: number): [number, number] => {
    const d = Math.floor(Math.log2(x + 1));
    const p = x - (2 ** d - 1);
    return [((p + 0.5) * W) / 2 ** d, 28 + d * LH];
  };
  const height = 28 + (levels - 1) * LH + 34;
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" style={{ maxWidth: W * 1.1 }} role="img" aria-label="Cây heap tương ứng với mảng">
      {a.map((_, x) => {
        if (x === 0) return null;
        const [x1, y1] = pos(Math.floor((x - 1) / 2));
        const [x2, y2] = pos(x);
        return <line key={`e${x}`} x1={x1} y1={y1} x2={x2} y2={y2} className="svg-line" strokeWidth={1.4} strokeDasharray={x >= size ? '3 4' : undefined} />;
      })}
      {a.map((v, x) => {
        const [cx, cy] = pos(x);
        return (
          <g key={x}>
            <RoleBox x={cx - R} y={cy - R + 2} w={2 * R} h={2 * R - 4} rx={R} role={(roles[x] as never) ?? 'chua-xet'} text={v} fontSize={14} />
            <text x={cx} y={cy + R + 10} textAnchor="middle" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
              {x}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function B4View({ step }: ViewProps<B4Input, B4State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const roles = s.a.map((_, x) => rm.get(`a:${x}`));
  const regions: Region[] = [];
  if (s.size > 0) regions.push({ from: 0, to: s.size - 1, label: s.phase === 'build' ? 'đang dựng heap' : 'heap' });
  if (s.size < s.a.length) regions.push({ from: s.size, to: s.a.length - 1, label: 'đã sắp' });
  return (
    <div className="grid gap-2">
      <p className="text-sm text-muted">
        {s.phase === 'build' ? 'Pha 1: dựng max-heap, mỗi nút không nhỏ hơn các con của nó.' : s.phase === 'sort' ? 'Pha 2: đổi gốc về cuối rồi vun lại; nét đứt là phần đã rời heap.' : 'Đã sắp xong.'}
      </p>
      <HeapTree a={s.a} size={s.size} roles={roles} />
      <ArrayView values={s.a} roles={roles} regions={regions} cell={s.a.length > 12 ? 38 : 46} title="Mảng, cùng dữ liệu với cây" />
    </div>
  );
}
