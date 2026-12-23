import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import type { B11Input, B11State } from './trace';

export function B11View({ step }: ViewProps<B11Input, B11State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const roles: (Role | undefined)[] = s.a.map((_, i) => rm.get(`a:${i}`) ?? (i < s.l && !s.done ? 'loai' : undefined));
  const pointers = s.done ? [] : [{ index: s.l, label: 'l' }, { index: Math.max(0, s.r), label: 'r' }];
  const regions = !s.done && s.r >= s.l ? [{ from: s.l, to: s.r, label: 'cửa sổ' }] : [];
  // thanh dài 1,5·S; vạch đứng đánh dấu S, phần vượt tô đỏ
  const scale = Math.max(1, 1.5 * s.S);
  const ratio = Math.min(1, s.sum / scale);
  const limit = s.S / scale;
  return (
    <div className="space-y-3">
      <ArrayView values={s.a} roles={roles} pointers={pointers} regions={regions} cell={44} title="Dãy a và cửa sổ [l, r]" />
      <div className="max-w-md">
        <div className="flex justify-between text-sm text-muted">
          <span>
            Tổng cửa sổ: <b className="svg-ink font-mono">{s.sum}</b>
          </span>
          <span>vạch đứng: S = {s.S}</span>
        </div>
        <svg viewBox="0 0 300 18" className="w-full" role="img" aria-label={`Tổng cửa sổ ${s.sum} so với S = ${s.S}`}>
          <rect x={0} y={3} width={300} height={12} rx={3} className="svg-zone" />
          <rect x={0} y={3} width={300 * ratio} height={12} rx={3} className={`rb rb-${s.sum > s.S ? 'ket-qua' : 'da-chot'}`} />
          <line x1={300 * limit} x2={300 * limit} y1={0} y2={18} className="svg-ink-stroke" strokeWidth={2} />
        </svg>
        <p className="text-sm">
          Dài nhất: <b>{s.best}</b>, số đoạn: <b>{s.count}</b>
        </p>
      </div>
    </div>
  );
}
