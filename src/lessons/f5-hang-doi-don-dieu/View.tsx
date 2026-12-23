import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView, type Region } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import type { F5Input, F5State } from './trace';

/** Vẽ deque; các chỉ số vừa bị bỏ (gone) vẫn hiện mờ ở đúng chỗ của chúng: cuối (vô ích) hoặc đầu (hết hạn). */
function DequeRow({ label, q, gone, atEnd, cur, a, rm }: { label: string; q: number[]; gone: number[]; atEnd: boolean; cur: number; a: number[]; rm: Map<string, Role> }) {
  const goneSet = new Set(gone);
  const idx = atEnd && q.length ? [...q.slice(0, -1), ...[...gone].reverse(), q[q.length - 1]] : [...gone, ...q];
  const roleOf = (t: number): Role => (goneSet.has(t) ? 'loai' : t === cur ? 'dang-xet' : rm.get(`a:${t}`) === 'ket-qua' ? 'ket-qua' : 'so-sanh');
  return (
    <div>
      <p className="text-sm mb-1">{label}</p>
      {idx.length ? (
        <ArrayView
          values={idx.map((t) => String(a[t]))}
          roles={idx.map(roleOf)}
          indexLabel={(p) => `vt ${idx[p] + 1}`}
          pointers={[{ index: atEnd ? 0 : gone.length, label: 'đầu' }]}
          cell={44}
          maxScale={1}
          title={label}
        />
      ) : (
        <p className="text-sm text-muted">rỗng</p>
      )}
    </div>
  );
}

export function F5View({ step }: ViewProps<F5Input, F5State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.a.length) return <p className="text-sm">{step.message}</p>;
  const n = s.a.length;
  const regions: Region[] = s.i >= 0 ? [{ from: Math.max(0, s.i - s.k + 1), to: s.i, label: `cửa sổ ${s.k}` }] : [];
  const roles: (Role | undefined)[] = s.a.map((_, t) => rm.get(`a:${t}`));
  const W = n - s.k + 1;
  const cols = Array.from({ length: W }, (_, t) => t);
  const big = Math.max(...s.a.map((x) => String(x).length));
  const cell = Math.max(n > 12 ? 38 : 44, big * 10 + 12);
  return (
    <div className="space-y-3">
      <ArrayView values={s.a.map(String)} roles={roles} regions={regions} pointers={s.i >= 0 ? [{ index: s.i, label: 'i' }] : []} indexLabel={(t) => String(t + 1)} cell={cell} maxScale={1.1} title="Dãy a và cửa sổ hiện tại" />
      <div className="flex flex-wrap gap-6">
        <DequeRow label="Deque min (tăng dần từ đầu)" q={s.mn} gone={s.outMn} atEnd={step.anchor === 'bo-min'} cur={step.anchor === 'bo-min' ? s.i : -1} a={s.a} rm={rm} />
        <DequeRow label="Deque max (giảm dần từ đầu)" q={s.mx} gone={s.outMx} atEnd={step.anchor === 'bo-max'} cur={step.anchor === 'bo-max' ? s.i : -1} a={s.a} rm={rm} />
      </div>
      <GridView
        values={[cols.map((t) => (t < s.lo.length ? String(s.lo[t]) : '')), cols.map((t) => (t < s.hi.length ? String(s.hi[t]) : ''))]}
        roles={new Map<string, Role>(s.lo.length && step.anchor === 'ghi' ? [[`0,${s.lo.length - 1}`, 'ket-qua'], [`1,${s.hi.length - 1}`, 'ket-qua']] : [])}
        rowHeaders={['min', 'max']}
        colHeaders={cols.map((t) => `${t + 1}..${t + s.k}`)}
        cellW={Math.max(44, big * 10 + 14)}
        cellH={28}
        title="Kết quả theo từng cửa sổ"
      />
    </div>
  );
}
