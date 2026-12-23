import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import type { E3Input, E3State } from './trace';

export function E3View({ step }: ViewProps<E3Input, E3State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.a.length) return <p className="text-sm">Tổng lớn nhất: {s.best}</p>;
  const n = s.a.length;
  const regions = [];
  if (s.i >= 0) regions.push({ from: s.start, to: s.i, label: `cur = ${s.cur}` });
  const histRoles = new Map<string, Role>();
  for (let k = 0; k < n; k++) {
    if (s.curHist[k] !== null && (s.curHist[k] as number) < 0) histRoles.set(`0,${k}`, 'loai');
    if (k >= s.bl && k <= s.br && s.bestHist[k] !== null) histRoles.set(`1,${k}`, 'da-chot');
  }
  if (s.i >= 0) histRoles.set(`0,${s.i}`, 'dang-xet');
  return (
    <div className="space-y-3">
      <div className="min-w-0">
        <ArrayView
          values={s.a}
          roles={s.a.map((_, k) => rm.get(`a:${k}`) ?? (s.i < 0 ? undefined : k >= s.bl && k <= s.br && k <= s.i ? ('da-chot' as Role) : undefined))}
          regions={regions}
          pointers={s.i >= 0 ? [{ index: s.i, label: 'i' }] : []}
          indexLabel={(k) => String(k + 1)}
          cell={n > 14 ? 36 : 44}
          maxScale={1.2}
          title="Dãy a"
        />
      </div>
      <div className="min-w-0">
        <GridView
          values={[s.curHist.map((v) => (v === null ? '' : String(v))), s.bestHist.map((v) => (v === null ? '' : String(v)))]}
          roles={histRoles}
          rowHeaders={['cur', 'best']}
          colHeaders={s.a.map((_, k) => String(k + 1))}
          cellW={n > 14 ? 36 : 44}
          title="cur và best sau từng vị trí"
        />
      </div>
      <p className="text-sm">
        Đoạn tốt nhất hiện tại: [{s.bl + 1}, {s.br + 1}], tổng <b>{s.best}</b>.
      </p>
    </div>
  );
}
