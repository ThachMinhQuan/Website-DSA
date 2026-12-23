import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { I9Input, I9State } from './trace';

export function I9View({ step }: ViewProps<I9Input, I9State, undefined>) {
  const s = step.state;
  if (!s.s) return <p className="text-sm">{step.message}</p>;
  const n = s.s.length;
  const roles = new Map<string, Role>();
  const kasai = s.phase === 'lcp' || s.phase === 'in';
  const sameKey = (a: number, b: number) => !!s.keys && s.keys[a][0] === s.keys[b][0] && s.keys[a][1] === s.keys[b][1];

  const values = s.sa.map((p, r) => {
    const suf = s.s.slice(p);
    if (kasai) {
      const v = s.lcp[r];
      return [String(p + 1), suf, r === 0 ? '–' : v === null ? '·' : String(v)];
    }
    const cut = 2 * s.k;
    const shown = suf.length > cut ? `${suf.slice(0, cut)}|${suf.slice(cut)}` : suf;
    const key = s.keys ? `(${s.keys[p][0] >= 97 ? String.fromCharCode(s.keys[p][0]) : s.keys[p][0]}, ${s.keys[p][1] < 0 ? '−1' : s.keys[p][1] >= 97 ? String.fromCharCode(s.keys[p][1]) : s.keys[p][1]})` : '';
    return [String(p + 1), shown, key, String(s.rank[p])];
  });

  s.sa.forEach((p, r) => {
    if (kasai) {
      if (r === s.row) {
        roles.set(`${r},1`, 'dang-xet');
        roles.set(`${r},2`, 'ket-qua');
      } else if (r === s.row - 1) roles.set(`${r},1`, 'so-sanh');
      else if (s.lcp[r] !== null && r > 0) roles.set(`${r},2`, 'da-chot');
      return;
    }
    const tiePrev = r > 0 && sameKey(p, s.sa[r - 1]);
    const tieNext = r + 1 < n && sameKey(p, s.sa[r + 1]);
    if (tiePrev || tieNext) roles.set(`${r},2`, 'so-sanh');
    if (s.phase === 'hang') {
      const tie = (r > 0 && s.rank[p] === s.rank[s.sa[r - 1]]) || (r + 1 < n && s.rank[p] === s.rank[s.sa[r + 1]]);
      roles.set(`${r},3`, tie ? 'so-sanh' : 'da-chot');
    }
  });

  const cols = kasai ? ['vị trí', 'hậu tố', 'LCP'] : ['vị trí', 'hậu tố', 'khoá', s.phase === 'hang' ? 'hạng mới' : 'hạng cũ'];
  return (
    <div className="space-y-2">
      <GridView
        values={values}
        roles={roles}
        colHeaders={cols}
        rowHeaders={s.sa.map((_, r) => `dòng ${r + 1}`)}
        cellW={kasai ? 110 : 96}
        cellH={28}
        title={kasai ? 'Mảng hậu tố và LCP với dòng ngay trên' : `Vòng nhân đôi k = ${s.k}`}
      />
      <p className="text-xs text-muted">
        {kasai
          ? 'Ô xanh: hậu tố đang tính, ô vàng: hậu tố đứng ngay trên nó. LCP tính theo thứ tự vị trí trong xâu, không theo thứ tự dòng.'
          : `Vạch | trong hậu tố: sau ${2 * s.k} ký tự đầu (phần đang dùng để sắp). Khoá vàng: trùng với dòng kề, chưa phân biệt được. Hạng viền dày: đã là duy nhất. Ở vòng đầu, hạng là mã ký tự (hiển thị bằng chữ).`}
      </p>
      {s.phase === 'in' && (
        <div className="text-sm">
          <span className="text-muted">Số xâu con khác nhau: </span>
          <span className="font-mono font-bold">{s.distinct}</span>
        </div>
      )}
    </div>
  );
}
