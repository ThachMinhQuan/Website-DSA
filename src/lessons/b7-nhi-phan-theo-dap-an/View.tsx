import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { RoleBox } from '../../renderers/RoleBox';
import type { B7Input, B7State } from './trace';

/** Các khúc gỗ vẽ thành thanh ngang, vạch cắt mỗi L đơn vị, phần thừa gạch chéo. */
function Logs({ a, L }: { a: number[]; L: number | null }) {
  const unit = 12;
  const max = Math.max(...a);
  const rowH = 26;
  const left = 34;
  const width = left + max * unit + 70;
  const height = a.length * rowH + 8;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.2 }} role="img" aria-label="Các khúc gỗ và vạch cắt">
      <defs>
        <pattern id="b7-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" className="svg-line" strokeWidth={2} />
        </pattern>
      </defs>
      {a.map((x, i) => {
        const y = 4 + i * rowH;
        const k = L ? Math.floor(x / L) : 0;
        return (
          <g key={i}>
            <text x={left - 8} y={y + 15} textAnchor="end" fontSize={11} className="svg-muted" fontFamily="var(--font-mono)">
              {x}
            </text>
            {L ? (
              <>
                {Array.from({ length: k }, (_, p) => (
                  <rect key={p} x={left + p * L * unit} y={y} width={L * unit - 2} height={rowH - 8} rx={3} className={`rb rb-${p % 2 ? 'da-chot' : 'so-sanh'}`} />
                ))}
                {x - k * L > 0 && <rect x={left + k * L * unit} y={y} width={(x - k * L) * unit - 2} height={rowH - 8} rx={3} fill="url(#b7-hatch)" className="svg-zone" />}
                <text x={left + x * unit + 8} y={y + 15} fontSize={12} className="svg-ink" fontFamily="var(--font-mono)">
                  {k} khúc
                </text>
              </>
            ) : (
              <rect x={left} y={y} width={x * unit - 2} height={rowH - 8} rx={3} className="rb rb-chua-xet" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Trục đáp án chia thành hàng 20 ô; nhãn lo, hi, mid ghi ngay dưới ô. */
function Axis({ values, roles, labels }: { values: number[]; roles: Role[]; labels: Map<number, string[]> }) {
  const PER = 20;
  const CW = 32;
  const rowH = 58;
  const rows = Math.ceil(values.length / PER);
  const width = Math.min(values.length, PER) * CW + 8;
  const height = rows * rowH;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.3 }} role="img" aria-label="Trục đáp án L">
      {values.map((v, k) => {
        const x = 4 + (k % PER) * CW;
        const y = Math.floor(k / PER) * rowH + 2;
        const lab = labels.get(k) ?? [];
        return (
          <g key={k}>
            <RoleBox x={x + 1} y={y} w={CW - 2} h={28} rx={4} role={roles[k]} text={v} fontSize={12} />
            {lab.length > 0 && (
              <text x={x + CW / 2} y={y + 42} textAnchor="middle" fontSize={11} className="svg-accent" fontFamily="var(--font-mono)" fontWeight={600}>
                {lab.join(',')}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function B7View({ step }: ViewProps<B7Input, B7State, undefined>) {
  const s = step.state;
  const max = Math.max(...s.a);
  const tested = new Map(s.tested);
  const values = Array.from({ length: max }, (_, i) => i + 1);
  const roles: Role[] = values.map((L) => {
    if (L === s.mid) return 'dang-xet';
    if (tested.has(L)) return tested.get(L) ? 'ket-qua' : 'loai';
    if (L < s.lo) return 'da-chot';
    if (L > s.hi) return 'loai';
    return 'chua-xet';
  });
  const labels = new Map<number, string[]>();
  const add = (k: number, t: string) => labels.set(k, [...(labels.get(k) ?? []), t]);
  if (!s.done) {
    if (s.lo <= max) add(s.lo - 1, 'lo');
    if (s.hi >= 1) add(s.hi - 1, 'hi');
  }
  if (s.mid !== null) add(s.mid - 1, 'mid');
  return (
    <div className="grid gap-2">
      <div>
        <p className="text-sm text-muted mb-1">{`Trục đáp án L = 1..${max}. Ô viền đôi: chắc chắn đạt (L < lo); ô gạch: chắc chắn không đạt (L > hi); viền dày: L đã thử và đạt.`}</p>
        <Axis values={values} roles={roles} labels={labels} />
      </div>
      <div>
        <p className="text-sm text-muted mb-1">
          Cần m = {s.m} khúc{s.mid !== null && s.total !== null ? `; với L = ${s.mid} được ${s.total} khúc` : ''}
        </p>
        <Logs a={s.a} L={s.total !== null ? s.mid : null} />
      </div>
      {s.done && (
        <p className="text-[0.95rem]">
          Đáp án: <b>{s.ans}</b>
        </p>
      )}
    </div>
  );
}
