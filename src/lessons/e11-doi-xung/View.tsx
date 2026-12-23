import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView, type Region } from '../../renderers/ArrayView';
import { GridView, type GridArrow } from '../../renderers/GridView';
import type { E11Input, E11State } from './trace';

export function E11View({ step }: ViewProps<E11Input, E11State, undefined>) {
  const st = step.state;
  const rm = roleMap(step.marks);
  if (!st.s) return <p className="text-sm">Xâu con: "{step.vars['xâu con']}", dãy con dài {step.vars['dãy con dài']}</p>;
  const n = st.s.length;
  const pv: string[][] = [];
  const fv: string[][] = [];
  const pr = new Map<string, Role>();
  const fr = new Map<string, Role>();
  for (let l = 0; l < n; l++) {
    const prow: string[] = [];
    const frow: string[] = [];
    for (let r = 0; r < n; r++) {
      const p = r >= l ? st.pal[l][r] : null;
      const f = r >= l ? st.f[l][r] : null;
      prow.push(p === null ? '' : p ? '1' : '0');
      frow.push(f === null ? '' : String(f));
      const a = rm.get(`p:${l},${r}`) ?? (p ? 'da-chot' : undefined);
      if (a) pr.set(`${l},${r}`, a);
      const b = rm.get(`f:${l},${r}`) ?? (f !== null ? 'da-chot' : undefined);
      if (b) fr.set(`${l},${r}`, b);
    }
    pv.push(prow);
    fv.push(frow);
  }
  const arrows: GridArrow[] = [];
  if (step.anchor === 'khop' && st.r - st.l >= 2) arrows.push({ from: [st.l + 1, st.r - 1], to: [st.l, st.r], role: 'so-sanh' });
  if (step.anchor === 'bo') arrows.push({ from: [st.l + 1, st.r], to: [st.l, st.r], role: 'so-sanh' }, { from: [st.l, st.r - 1], to: [st.l, st.r], role: 'so-sanh' });
  for (let k = 0; k + 1 < st.path.length; k++) arrows.push({ from: st.path[k], to: st.path[k + 1], role: 'ket-qua' });
  const regions: Region[] = [];
  if (st.l >= 0 && st.r >= st.l) regions.push({ from: st.l, to: st.r, label: 'đoạn' });
  else if (st.path.length) regions.push({ from: st.bestL, to: st.bestL + st.bestLen - 1, label: 'xâu con dài nhất' });
  const rowHeaders = [...st.s].map((c, i) => `${i + 1} ${c}`);
  const colHeaders = [...st.s];
  return (
    <div className="space-y-3">
      <ArrayView values={[...st.s]} regions={regions} indexLabel={(i) => String(i + 1)} cell={36} maxScale={1.1} title="Xâu s" />
      <div className="flex flex-wrap gap-4">
        <div className="min-w-0">
          <GridView values={pv} roles={pr} rowHeaders={rowHeaders} colHeaders={colHeaders} corner="l \ r" cellW={30} cellH={30} title="pal[l][r]: s[l..r] đối xứng?" />
        </div>
        <div className="min-w-0">
          <GridView values={fv} roles={fr} arrows={arrows} rowHeaders={rowHeaders} colHeaders={colHeaders} corner="l \ r" cellW={30} cellH={30} title="f[l][r]: dãy con đối xứng dài nhất" />
        </div>
      </div>
      {st.lps && <p className="text-sm font-mono">Dãy con: {st.lps}</p>}
    </div>
  );
}
