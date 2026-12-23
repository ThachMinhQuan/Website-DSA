import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView, type Pointer } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import type { E9Input, E9State } from './trace';

function chip(role: Role) {
  return { background: `var(--r-${role}-f)`, borderColor: `var(--r-${role}-s)` };
}

export function E9View({ step }: ViewProps<E9Input, E9State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.cnt.length) return <p className="text-sm">Số cách: {step.vars['số cách']}, số tổng trả được: {step.vars['số tổng']}</p>;
  const pointers: Pointer[] = [];
  if (s.phase === 'dem' && s.j >= 0) pointers.push({ index: s.j, label: 'j' }, { index: s.from, label: 'j−a' });
  const coins = (
    <div className="flex flex-wrap gap-1 text-sm items-center">
      <span className="text-muted mr-1">Mệnh giá:</span>
      {s.a.map((x, k) => {
        const role: Role = k === s.coin ? 'dang-xet' : s.phase === 'xong' || (s.coin >= 0 && k < s.coin) ? 'da-chot' : 'chua-xet';
        return (
          <span key={k} className="border rounded px-2 py-0.5 font-mono" style={chip(role)}>
            {x}
          </span>
        );
      })}
    </div>
  );
  const cntView = (
    <ArrayView
      values={s.cnt}
      roles={s.cnt.map((_, j) => rm.get(`c:${j}`))}
      pointers={pointers}
      indexLabel={(j) => String(j)}
      cell={s.S > 14 ? 34 : 42}
      maxScale={1.2}
      title="cnt[j]: số cách trả đúng j"
    />
  );
  const cols = s.can.map((_, t) => String(t));
  const cw = s.can.length > 24 ? 22 : 28;
  const bitRow = (row: boolean[]) => row.map((b) => (b ? '1' : '·'));
  if (s.phase === 'dem')
    return (
      <div className="space-y-3">
        {coins}
        {cntView}
      </div>
    );
  if (s.phase === 'dich') {
    const roles = new Map<string, Role>();
    s.can.forEach((b, t) => {
      if (s.before[t]) roles.set(`0,${t}`, 'da-chot');
      if (s.shifted[t]) roles.set(`1,${t}`, 'so-sanh');
      const r = rm.get(`b:${t}`) ?? (b ? 'da-chot' : undefined);
      if (r) roles.set(`2,${t}`, r);
    });
    const x = s.coin >= 0 ? s.a[s.coin] : 0;
    return (
      <div className="space-y-3">
        {coins}
        <GridView
          values={[bitRow(s.before), bitRow(s.shifted), bitRow(s.can)]}
          roles={roles}
          rowHeaders={['can', `<< ${x}`, 'OR']}
          colHeaders={cols}
          cellW={cw}
          cellH={30}
          title="Bit t bật: trả được đúng t bằng một tập con các tờ"
        />
      </div>
    );
  }
  const roles = new Map<string, Role>();
  s.can.forEach((b, t) => {
    const r = rm.get(`b:${t}`) ?? (b ? 'da-chot' : undefined);
    if (r) roles.set(`0,${t}`, r);
  });
  return (
    <div className="space-y-3">
      {cntView}
      <GridView values={[bitRow(s.can)]} roles={roles} rowHeaders={['can']} colHeaders={cols} cellW={cw} cellH={30} title="Các tổng trả được (mỗi tờ một lần)" />
    </div>
  );
}
