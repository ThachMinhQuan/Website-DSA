import type { ViewProps } from '../../components/sim-types';
import type { L1Input, L1State } from './trace';

const W = 520;
const LEFT = 86;
const RIGHT = 150;
const ROW = 24;
const CAP = 20; // trục log10 từ 0 tới 10^20, vượt thì cắt và đánh dấu

export function L1View({ step }: ViewProps<L1Input, L1State, undefined>) {
  const s = step.state;
  if (!s.classes.length && !s.answers.length) return <p className="text-sm">{step.message}</p>;
  const plot = W - LEFT - RIGHT;
  const X = (lg: number) => LEFT + (Math.max(0, Math.min(lg, CAP)) / CAP) * plot;
  const H = s.classes.length * ROW + 30;
  return (
    <div className="space-y-3">
      {s.classes.length > 0 && (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W * 1.3 }} role="img" aria-label="Số phép tính của từng lớp độ phức tạp so với ngân sách">
          {[0, 5, 10, 15, 20].map((k) => (
            <g key={k}>
              <line x1={X(k)} y1={4} x2={X(k)} y2={H - 22} stroke="currentColor" opacity={0.1} />
              <text x={X(k)} y={H - 8} fontSize={10} textAnchor="middle" className="svg-muted" fontFamily="var(--font-mono)">
                10^{k}
              </text>
            </g>
          ))}
          {s.classes.map((c, k) => {
            const y = 6 + k * ROW;
            const role = c.status === 'kip' ? 'da-chot' : c.status === 'vuot' ? 'ket-qua' : 'chua-xet';
            const over = c.lg > CAP;
            return (
              <g key={c.name}>
                <text x={LEFT - 8} y={y + 14} fontSize={12} textAnchor="end" fontFamily="var(--font-mono)" fill="currentColor" fontWeight={c.status === 'kip' ? 700 : 400}>
                  {c.name}
                </text>
                <rect x={LEFT} y={y + 3} width={Math.max(2, X(c.lg) - LEFT)} height={ROW - 8} rx={3} className={`rb rb-${role}`} />
                {over && (
                  <text x={X(CAP) - 12} y={y + 14} fontSize={12} fontWeight={700} fill="currentColor">
                    »
                  </text>
                )}
                <text x={W - RIGHT + 10} y={y + 14} fontSize={11} fontFamily="var(--font-mono)" fill="currentColor" opacity={c.status === 'chua' ? 0.55 : 1}>
                  {c.text}
                </text>
              </g>
            );
          })}
          <line x1={X(s.lgB)} y1={0} x2={X(s.lgB)} y2={H - 22} className="re re-so-sanh" strokeWidth={2} />
          <text x={X(s.lgB) + 4} y={H - 24} fontSize={11} fontWeight={600} fill="currentColor">
            B = {s.B}
          </text>
        </svg>
      )}
      <table className="text-sm">
        <thead>
          <tr className="text-muted">
            <th className="pr-4 text-left font-normal">#</th>
            <th className="pr-4 text-left font-normal">n</th>
            <th className="pr-4 text-left font-normal">T</th>
            <th className="text-left font-normal">Kết quả</th>
          </tr>
        </thead>
        <tbody className="font-mono">
          {s.rows.map(([n, T], i) => (
            <tr key={i} className={i === s.cur ? 'font-bold' : ''}>
              <td className="pr-4">{i + 1}</td>
              <td className="pr-4">{n}</td>
              <td className="pr-4">{T}</td>
              <td>{s.answers[i] ?? ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-muted">Trục ngang theo thang log: mỗi vạch là gấp 10^5 lần. Vạch vàng là ngân sách B. Đỏ: lớp đã thử và quá giờ. Lục: lớp được chọn. Dấu » nghĩa là vượt xa 10^20.</p>
    </div>
  );
}
