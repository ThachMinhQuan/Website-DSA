import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import type { L5Input, L5State } from './trace';

function Chip({ v, role, title }: { v: number | string; role: Role; title?: string }) {
  return (
    <span
      title={title}
      className="inline-flex min-w-8 items-center justify-center rounded px-1.5 py-0.5 font-mono text-sm"
      style={{ background: `var(--r-${role}-f)`, border: `${role === 'ket-qua' || role === 'dang-xet' ? 2.5 : 1}px solid var(--r-${role}-s)` }}
    >
      {v}
    </span>
  );
}

function Groups({ title, g, diff, names }: { title: string; g: [number[], number[]]; diff: number | null; names: [string, string] }) {
  const s = g.map((x) => x.reduce((p, q) => p + q, 0));
  return (
    <div className="space-y-1">
      <p className="text-sm font-semibold">
        {title}
        {diff !== null && <span className="font-normal text-muted"> · chênh lệch {diff}</span>}
      </p>
      {[0, 1].map((k) => (
        <div key={k} className="flex flex-wrap items-center gap-1 text-sm">
          <span className="w-16 text-muted">{names[k]}</span>
          {g[k].map((x, i) => (
            <Chip key={i} v={x} role={k === 0 ? 'dang-xet' : 'so-sanh'} />
          ))}
          <span className="ml-1 font-mono font-bold">= {s[k]}</span>
        </div>
      ))}
    </div>
  );
}

export function L5View({ step }: ViewProps<L5Input, L5State, undefined>) {
  const s = step.state;
  if (!s.a.length) return <p className="text-sm">{step.message}</p>;
  const exactGroups: [number[], number[]] | null = s.best >= 0 || s.exact !== null ? [s.exactA.map((i) => s.a[i]), s.a.filter((_, i) => !s.exactA.includes(i))] : null;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1 text-sm">
        <span className="text-muted">Các món:</span>
        {s.a.map((x, i) => (
          <Chip key={i} v={x} role="chua-xet" title={`món ${i + 1}`} />
        ))}
        <span className="ml-2 text-muted">tổng {s.total}</span>
      </div>
      {s.sums.length > 0 && (
        <div className="space-y-1">
          <p className="text-sm">
            <span className="text-muted">Tổng có thể của nhóm A ({s.sums.length} = 2^{Math.round(Math.log2(s.sums.length))}):</span>
          </p>
          <div className="flex flex-wrap gap-1">
            {s.sums.map((v, k) => (
              <Chip key={k} v={v} role={k === s.best ? 'ket-qua' : k >= s.fresh ? 'so-sanh' : 'chua-xet'} />
            ))}
          </div>
        </div>
      )}
      {exactGroups && s.exact !== null && <Groups title="Vét cạn (chính xác)" g={exactGroups} diff={s.exact} names={['Nhóm A', 'Nhóm B']} />}
      {s.b.length > 0 && (
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1 text-sm">
            <span className="text-muted">Thứ tự tham lam:</span>
            {s.b.map((x, k) => (
              <Chip key={k} v={x} role={k === s.cur ? 'dang-xet' : k < s.cur || s.cur < 0 ? (s.greedy !== null || k < s.cur ? 'loai' : 'chua-xet') : 'chua-xet'} />
            ))}
          </div>
          <Groups title="Tham lam (gần đúng)" g={s.g} diff={s.greedy} names={['Nhóm 1', 'Nhóm 2']} />
        </div>
      )}
      <p className="text-xs text-muted">Vàng: tổng vừa sinh khi thêm một món. Đỏ đậm: tổng cho chênh lệch nhỏ nhất. Danh sách tổng gấp đôi sau mỗi món: đó là 2^n, lý do vét cạn chỉ chạy được khi n nhỏ.</p>
    </div>
  );
}
