import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView, type Pointer } from '../../renderers/ArrayView';
import type { E8Input, E8State } from './trace';

function chip(role: Role) {
  return { background: `var(--r-${role}-f)`, borderColor: `var(--r-${role}-s)` };
}

const KIND: Record<string, string> = {
  xuoi: 'không giới hạn, duyệt j tăng dần',
  nguoc: 'gói 0/1, duyệt j giảm dần',
  sai: 'gói 0/1 nhưng duyệt j tăng dần (sai)',
};

export function E8View({ step }: ViewProps<E8Input, E8State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.dp.length) return <p className="text-sm">Giá trị lớn nhất: {step.vars['giá trị lớn nhất']}</p>;
  const pointers: Pointer[] = [];
  if (s.j >= 0) pointers.push({ index: s.j, label: 'j' });
  if (s.from >= 0) pointers.push({ index: s.from, label: s.kind === 'xuoi' ? 'j−w' : 'j−pw' });
  return (
    <div className="space-y-3">
      <ArrayView
        values={s.dp}
        roles={s.dp.map((_, j) => rm.get(`d:${j}`))}
        pointers={pointers}
        indexLabel={(j) => String(j)}
        cell={s.W > 14 ? 34 : 42}
        maxScale={1.2}
        title="dp[j]: giá trị lớn nhất khi tổng khối lượng không quá j"
      />
      <table className="text-sm border-collapse">
        <thead>
          <tr className="text-muted">
            <th className="px-2 text-left font-normal">loại</th>
            <th className="px-2 font-normal">w</th>
            <th className="px-2 font-normal">v</th>
            <th className="px-2 font-normal">c</th>
          </tr>
        </thead>
        <tbody>
          {s.items.map((it, i) => {
            const role: Role | undefined = i === s.item ? 'dang-xet' : s.item < 0 || i < s.item ? 'da-chot' : undefined;
            return (
              <tr key={i} className="border" style={role ? chip(role) : undefined}>
                <td className="px-2">{i + 1}</td>
                <td className="px-2 text-center font-mono">{it.w}</td>
                <td className="px-2 text-center font-mono">{it.v}</td>
                <td className="px-2 text-center font-mono">{it.c}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {s.item >= 0 && (
        <div className="text-sm">
          <p className="text-muted mb-1">
            Loại {s.item + 1}: {KIND[s.kind]}
          </p>
          {s.kind !== 'xuoi' && (
            <div className="flex flex-wrap gap-1">
              {s.packs.map((p, k) => {
                const role: Role = k === s.pack ? 'dang-xet' : k < s.pack ? 'da-chot' : 'chua-xet';
                return (
                  <span key={k} className="border rounded px-2 py-0.5 font-mono" style={chip(role)}>
                    {p.take} món ({p.pw}, {p.pv})
                  </span>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
