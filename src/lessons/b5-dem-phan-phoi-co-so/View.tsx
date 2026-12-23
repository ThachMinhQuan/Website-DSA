import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import type { B5Input, B5State } from './trace';

/** Viết số với chữ số đang xét nằm trong ngoặc, ví dụ 1[7]0 khi xét hàng chục. */
function withDigit(v: number, exp: number, width: number): string {
  const s = String(v).padStart(width, '0');
  const pos = width - 1 - Math.round(Math.log10(exp));
  if (pos < 0) return String(v);
  return `${s.slice(0, pos)}[${s[pos]}]${s.slice(pos + 1)}`;
}

export function B5View({ step }: ViewProps<B5Input, B5State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (s.cnt.length === 0 && s.phase === 'xong' && s.out.length === 0) return <p className="text-sm text-muted">{step.message}</p>;
  const radix = s.mode === 'radix';
  const showDigits = radix && s.phase !== 'xong';
  const aVals = s.a.map((v) => (showDigits ? withDigit(v, s.exp, s.width) : v));
  const cellA = radix ? 40 + s.width * 13 : 44;
  const cntCell = s.cnt.length > 24 ? 30 : 40;
  return (
    <div className="grid gap-2">
      <div>
        <p className="text-sm text-muted mb-1">{radix ? `Đầu vào lượt ${s.pass}; chữ số đang xét nằm trong ngoặc` : 'Dãy đầu vào'}</p>
        <ArrayView values={aVals} roles={s.a.map((_, x) => rm.get(`a:${x}`))} cell={cellA} title="Dãy đầu vào của lượt" />
      </div>
      {s.cnt.length > 0 && (
        <div>
          <p className="text-sm text-muted mb-1">
            Mảng cnt, chỉ số 0..{s.base}
            {s.phase === 'dem' ? ': cnt[d + 1] đếm số phần tử có chữ số d' : s.phase !== 'xong' ? ': cnt[d] là vị trí trống tiếp theo của nhóm d' : ''}
          </p>
          <ArrayView values={s.cnt} roles={s.cnt.map((_, d) => rm.get(`c:${d}`))} cell={cntCell} title="Mảng đếm" />
        </div>
      )}
      {s.phase !== 'xong' && s.out.length > 0 && (
        <div>
          <p className="text-sm text-muted mb-1">Mảng kết quả out</p>
          <ArrayView values={s.out.map((v) => (v === null ? '' : v))} roles={s.out.map((_, x) => rm.get(`o:${x}`))} cell={cellA} title="Mảng kết quả" />
        </div>
      )}
    </div>
  );
}
