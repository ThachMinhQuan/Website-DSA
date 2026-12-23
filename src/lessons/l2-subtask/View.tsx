import type { ViewProps } from '../../components/sim-types';
import { ArrayView } from '../../renderers/ArrayView';
import type { L2Input, L2State } from './trace';

const SUBS = [
  { name: 'Subtask 1', cond: 'n ≤ 2000', pts: 30 },
  { name: 'Subtask 2', cond: 'a_i ∈ [0, 10^6], S ∈ [0, 2·10^6]', pts: 30 },
  { name: 'Subtask 3', cond: 'không thêm điều kiện', pts: 40 },
];
// cách k giải được subtask nào (đúng và kịp giờ)
const SOLVES = [
  [true, false, false],
  [false, true, false],
  [true, true, true],
];
const METHOD = ['Cách 1: mọi cặp O(n²)', 'Cách 2: mảng đếm O(n + 10^6)', 'Cách 3: sắp xếp + hai con trỏ O(n log n)'];

export function L2View({ step }: ViewProps<L2Input, L2State, undefined>) {
  const s = step.state;
  if (!s.a.length) return <p className="text-sm">{step.message}</p>;
  return (
    <div className="space-y-3">
      <table className="text-sm">
        <thead>
          <tr className="text-muted">
            <th className="pr-3 text-left font-normal"></th>
            <th className="pr-3 text-left font-normal">Ràng buộc thêm</th>
            <th className="pr-3 text-left font-normal">Điểm</th>
            <th className="pr-3 text-left font-normal">Dữ liệu này</th>
            <th className="px-1 font-normal">C1</th>
            <th className="px-1 font-normal">C2</th>
            <th className="px-1 font-normal">C3</th>
          </tr>
        </thead>
        <tbody>
          {SUBS.map((t, k) => (
            <tr key={t.name}>
              <td className="whitespace-nowrap pr-3 font-semibold">{t.name}</td>
              <td className="pr-3">{t.cond}</td>
              <td className="pr-3 font-mono">{t.pts}</td>
              <td className="whitespace-nowrap pr-3">{s.sub[k] ? 'thoả' : 'không thoả'}</td>
              {SOLVES.map((row, m) => (
                <td key={m} className="px-1 text-center font-mono">
                  {row[k] ? '✓' : '·'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm">
        <span className="text-muted">S = </span>
        <span className="font-mono font-bold">{s.S}</span>
        <span className="text-muted"> · Đang chạy: </span>
        <span className="font-semibold">{s.method ? METHOD[s.method - 1] : 'phân loại dữ liệu'}</span>
        {s.method === 3 && <span className="text-muted"> (mảng đã sắp)</span>}
      </p>
      <ArrayView values={s.arr} roles={s.roles} pointers={s.pointers} indexLabel={(i) => String(i + 1)} cell={44} maxScale={1.2} title="Mảng đang xét" />
      {s.method === 2 && s.cnt.length > 0 && (
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="text-muted">cnt:</span>
          {s.cnt.map(([v, c]) => (
            <span key={v} className="rounded border px-2 font-mono">
              {v}: {c}
            </span>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        {[0, 1, 2].map((k) => (
          <div key={k}>
            <span className="text-muted">Cách {k + 1}{k + 1 === s.chosen ? ' (được gọi)' : ''}: </span>
            <span className="font-mono font-bold">{k === 1 && s.skip2 ? 'không dùng được' : s.ans[k] ?? '…'}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted">Bảng trên: ✓ nghĩa là cách đó đúng và kịp giờ ở subtask đó. Ô xanh lục: phần tử tạo thành cặp có tổng S. Ô đỏ: giá trị làm cách 2 không dùng được.</p>
    </div>
  );
}
