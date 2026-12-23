import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import type { A16Input, A16State } from './trace';

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const CHUNK = 30;
const STEP = 15;
const LABEL_W = 150;
const ROW_H = 26;

/** Trục số 0..L−1 cắt thành các đoạn 30 số; mỗi hàng chấm các x thỏa một phương trình, hàng cuối là phương trình đã gộp. */
export function A16View({ step }: ViewProps<A16Input, A16State, undefined>) {
  const s = step.state;
  const eqs = s.eqs.map(([r, m]) => [Number(r), Number(m)] as const);
  const L = eqs.reduce((acc, [, m]) => (acc / gcd(acc, m)) * m, 1);
  const R = Number(s.R);
  const M = Number(s.M);
  const rows = eqs.length + 1;
  const blockH = rows * ROW_H + 24;
  const chunks = Math.ceil(L / CHUNK);
  const width = LABEL_W + Math.min(L, CHUNK) * STEP + 12;
  const height = chunks * blockH + 4;
  const roleOfEq = (idx: number): Role => (idx < s.i || s.done ? 'da-chot' : idx === s.i ? 'dang-xet' : 'chua-xet');
  const cand = s.cand === null ? null : Number(s.cand);
  const ans = s.done && !s.fail ? R : null;
  const labels = [...eqs.map(([r, m]) => `x ≡ ${r} (mod ${m})`), `gộp: x ≡ ${s.R} (mod ${s.M})`];
  return (
    <div className="grid gap-2">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.25 }} role="img" aria-label="Trục số với các nghiệm của từng phương trình và của phương trình đã gộp">
        {Array.from({ length: chunks }, (_, c) => {
          const from = c * CHUNK;
          const to = Math.min(L, from + CHUNK);
          const y0 = c * blockH + 6;
          const xAt = (x: number) => LABEL_W + (x - from) * STEP + STEP / 2;
          const inChunk = (x: number | null) => x !== null && x >= from && x < to;
          const xs = Array.from({ length: to - from }, (_, t) => from + t);
          return (
            <g key={c}>
              {inChunk(cand) && <line x1={xAt(cand!)} x2={xAt(cand!)} y1={y0} y2={y0 + rows * ROW_H} className="re re-so-sanh" />}
              {inChunk(ans) && <line x1={xAt(ans!)} x2={xAt(ans!)} y1={y0} y2={y0 + rows * ROW_H} className="re re-ket-qua" />}
              {labels.map((lab, idx) => {
                const y = y0 + idx * ROW_H + ROW_H / 2;
                const merged = idx === eqs.length;
                const role: Role = merged ? 'ket-qua' : roleOfEq(idx);
                const hit = (x: number) => (merged ? !s.fail && x % M === R : x % eqs[idx][1] === eqs[idx][0]);
                return (
                  <g key={idx}>
                    <text x={LABEL_W - 10} y={y + 4} textAnchor="end" fontSize={13} fontFamily="var(--font-mono)" className={merged || role === 'dang-xet' ? 'svg-accent' : 'svg-ink'}>
                      {lab}
                    </text>
                    <line x1={LABEL_W} x2={LABEL_W + (to - from) * STEP} y1={y} y2={y} className="svg-line" />
                    {xs.filter(hit).map((x) => (
                      <circle key={x} cx={xAt(x)} cy={y} r={merged ? 5.5 : 4.5} className={`mk-${role}`} />
                    ))}
                  </g>
                );
              })}
              {xs
                .filter((x) => x % 5 === 0)
                .map((x) => (
                  <text key={x} x={xAt(x)} y={y0 + rows * ROW_H + 13} textAnchor="middle" fontSize={11} className="svg-muted" fontFamily="var(--font-mono)">
                    {x}
                  </text>
                ))}
            </g>
          );
        })}
      </svg>
      <p className="text-sm text-muted">
        Trục số từ 0 đến {L - 1} (BCNN các modulo), cắt thành đoạn {CHUNK} số. Một số x là nghiệm của hệ khi nó có chấm ở mọi hàng.
        {s.fail && ' Không có cột nào có chấm ở mọi hàng đã xét: hệ vô nghiệm.'}
      </p>
    </div>
  );
}
