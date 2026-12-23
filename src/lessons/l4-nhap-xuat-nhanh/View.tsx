import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { show, type L4Input, type L4State } from './trace';

function roleOf(s: L4State, k: number): Role {
  if (s.skip && k >= s.skip[0] && k <= s.skip[1]) return 'loai';
  if (s.phase === 'chu-so' || s.phase === 'dau') {
    if (k === s.pos) return 'dang-xet';
    if (k >= s.numFrom && k < s.pos) return 'so-sanh';
  }
  if (s.phase === 'xong' && k >= s.numFrom && k < s.pos) return 'da-chot';
  if (k < s.done) return 'loai';
  return 'chua-xet';
}

export function L4View({ step }: ViewProps<L4Input, L4State, undefined>) {
  const s = step.state;
  if (!s.chars.length) return <p className="text-sm">{step.message}</p>;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1" role="img" aria-label="Bộ đệm ký tự của dữ liệu vào">
        {s.chars.map((c, k) => {
          const r = roleOf(s, k);
          const ws = show(c) !== c;
          return (
            <span
              key={k}
              className="inline-flex h-8 w-7 items-center justify-center rounded font-mono text-sm"
              style={{
                background: `var(--r-${r}-f)`,
                border: `${r === 'dang-xet' ? 2.5 : 1}px solid var(--r-${r}-s)`,
                opacity: r === 'loai' ? 0.55 : 1,
                color: ws ? 'var(--color-muted, #888)' : undefined,
                fontSize: ws ? 17 : undefined,
              }}
            >
              {show(c)}
            </span>
          );
        })}
        {(s.phase === 'xong' || s.phase === 'cong' || s.phase === 'in') && s.pos >= s.chars.length && (
          <span className="inline-flex h-8 items-center px-1 font-mono text-xs text-muted">EOF</span>
        )}
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div>
          <span className="text-muted">x = </span>
          <span className="font-mono font-bold">
            {s.x}
            {s.neg && (s.phase === 'dau' || s.phase === 'chu-so') ? ' (âm)' : ''}
          </span>
        </div>
        <div>
          <span className="text-muted">Đã đọc: </span>
          <span className="font-mono">{s.read.length ? `n = ${s.read[0]}${s.read.length > 1 ? `; ${s.read.slice(1).join(', ')}` : ''}` : '—'}</span>
        </div>
        <div>
          <span className="text-muted">Tổng: </span>
          <span className="font-mono font-bold">{s.sum}</span>
        </div>
        <div>
          <span className="text-muted">Lớn nhất: </span>
          <span className="font-mono font-bold">{s.mx ?? '—'}</span>
        </div>
      </div>
      <p className="text-xs text-muted">␣ dấu cách, ↵ xuống dòng, ␍ ký tự \r của tệp Windows, ⇥ tab. Viền đậm: ký tự đang đọc. Vàng: các chữ số đang ghép. Xanh lục: số vừa đọc xong. Mờ: đã dùng hoặc bỏ qua.</p>
    </div>
  );
}
