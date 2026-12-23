import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { ArrowMarkers, RoleBox } from '../../renderers/RoleBox';
import type { A19Input, A19State } from './trace';

const PER_ROW = 10;
const CW = 40;
const CH = 34;

/** Bảng Grundy g[0..M] xếp thành hàng 10 ô; ô đang tính và các ô đi tới được được tô. */
function GrundyTable({ s }: { s: A19State }) {
  const M = s.g.length;
  const rows = Math.ceil(M / PER_ROW);
  const top = 16;
  const rowH = CH + 20;
  const width = Math.min(M, PER_ROW) * CW + 8;
  const height = top + rows * rowH;
  const tgt = new Set(s.targets);
  const roleOf = (x: number): Role => {
    if (x === s.cur) return 'dang-xet';
    if (tgt.has(x)) return 'so-sanh';
    const v = s.g[x];
    if (v === null) return 'chua-xet';
    return v === 0 ? 'ket-qua' : 'da-chot';
  };
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.3 }} role="img" aria-label="Bảng Grundy: ô x ghi g[x], đánh dấu sao là thế thua g = 0">
      {Array.from({ length: M }, (_, x) => {
        const r = Math.floor(x / PER_ROW);
        const c = x % PER_ROW;
        const X0 = 4 + c * CW;
        const Y0 = top + r * rowH;
        const v = s.g[x];
        return (
          <g key={x}>
            <text x={X0 + CW / 2} y={Y0 - 3} textAnchor="middle" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
              {x}
            </text>
            <RoleBox x={X0 + 2} y={Y0} w={CW - 4} h={CH - 4} rx={4} role={roleOf(x)} text={v === null ? '' : v} fontSize={14} />
          </g>
        );
      })}
    </svg>
  );
}

/** Đồ thị trạng thái một bước: đống cur viên và các đống đi tới được, kèm Grundy của chúng. */
function MoveGraph({ s }: { s: A19State }) {
  if (s.cur < 0) return null;
  const n = s.targets.length;
  const rowH = 46;
  const height = Math.max(1, n) * rowH + 10;
  const width = 300;
  const src: [number, number] = [36, height / 2];
  return (
    <div className="flex flex-wrap items-center gap-4">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: 360 }} role="img" aria-label={`Từ đống ${s.cur} viên đi tới ${n} trạng thái`}>
        <ArrowMarkers prefix="a19" />
        {s.targets.map((t, i) => {
          const y = 5 + i * rowH + rowH / 2;
          const v = s.g[t];
          return (
            <g key={t}>
              <line x1={src[0] + 22} y1={src[1]} x2={170} y2={y} className="svg-line" strokeWidth={1.4} markerEnd="url(#a19-chua-xet)" />
              <text x={110} y={(src[1] + y) / 2 - 4} fontSize={11} className="svg-muted" textAnchor="middle">
                −{s.cur - t}
              </text>
              <RoleBox x={176} y={y - 15} w={44} h={30} rx={15} role={v === 0 ? 'ket-qua' : 'so-sanh'} text={t} fontSize={13} />
              <text x={232} y={y + 4} fontSize={12} className="svg-ink" fontFamily="var(--font-mono)">
                g = {v ?? '?'}
              </text>
            </g>
          );
        })}
        <RoleBox x={src[0] - 22} y={src[1] - 16} w={44} h={32} rx={16} role="dang-xet" text={s.cur} fontSize={14} />
        {n === 0 && (
          <text x={80} y={src[1] + 4} fontSize={12} className="svg-muted">
            không có nước đi
          </text>
        )}
      </svg>
      {s.reach && (
        <p className="font-mono text-[0.95rem]">
          mex{'{'}
          {s.reach.join(', ')}
          {'}'} = {s.mex ?? '?'}
        </p>
      )}
    </div>
  );
}

/** XOR theo từng cột bit các giá trị Grundy của các đống. */
function XorTable({ s }: { s: A19State }) {
  const gv = (a: number) => (s.S.length ? (s.g[a] ?? 0) : a);
  const vals = s.heaps.map(gv);
  const W = Math.max(3, ...vals.map((v) => v.toString(2).length));
  const labels = s.heaps.map((a, i) => (s.S.length ? `đống ${i + 1} (${a} viên): g = ${vals[i]}` : `đống ${i + 1}: ${a}`));
  labels.push(`X = ${s.X}`);
  const labelW = Math.max(...labels.map((l) => l.length)) * 7 + 14;
  const BW = 28;
  const RH = 28;
  const top = 18;
  const width = labelW + W * BW + 8;
  const height = top + (s.heaps.length + 1) * RH + 10;
  const bits = (v: number) => Array.from({ length: W }, (_, c) => (v >> (W - 1 - c)) & 1);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.3 }} role="img" aria-label="XOR các giá trị Grundy theo từng cột bit">
      {Array.from({ length: W }, (_, c) => (
        <text key={c} x={labelW + c * BW + BW / 2} y={12} textAnchor="middle" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
          {W - 1 - c}
        </text>
      ))}
      {vals.map((v, i) => {
        const y = top + i * RH;
        const done = i < s.xored;
        return (
          <g key={i}>
            <text x={labelW - 8} y={y + RH / 2 + 3} textAnchor="end" fontSize={12} className="svg-ink" fontFamily="var(--font-mono)">
              {labels[i]}
            </text>
            {bits(v).map((b, c) => (
              <RoleBox key={c} x={labelW + c * BW + 1} y={y + 1} w={BW - 2} h={RH - 4} rx={3} role={!done ? 'chua-xet' : i === s.xored - 1 && !s.done ? 'dang-xet' : 'da-chot'} text={b} fontSize={12} />
            ))}
          </g>
        );
      })}
      {(() => {
        const y = top + vals.length * RH + 6;
        return (
          <g>
            <line x1={labelW - 4} x2={labelW + W * BW + 4} y1={y - 3} y2={y - 3} className="svg-line" strokeWidth={1.5} />
            <text x={labelW - 8} y={y + RH / 2 + 3} textAnchor="end" fontSize={12} className="svg-ink" fontFamily="var(--font-mono)" fontWeight={600}>
              {labels[labels.length - 1]}
            </text>
            {bits(s.X).map((b, c) => (
              <RoleBox key={c} x={labelW + c * BW + 1} y={y + 1} w={BW - 2} h={RH - 4} rx={3} role={s.xored === 0 ? 'chua-xet' : s.done ? 'ket-qua' : 'so-sanh'} text={b} fontSize={12} />
            ))}
          </g>
        );
      })()}
    </svg>
  );
}

export function A19View({ step }: ViewProps<A19Input, A19State, undefined>) {
  const s = step.state;
  const phase1 = s.S.length > 0 && s.cur >= 0;
  return (
    <div className="grid gap-3">
      <div className="font-mono text-[0.95rem]">
        {s.S.length ? <>S = {'{'}{s.S.join(', ')}{'}'}</> : <>Nim thường: bốc bao nhiêu cũng được, g[a] = a</>} · các đống: {s.heaps.join(', ')}
      </div>
      {s.S.length > 0 && (
        <div className="grid gap-1">
          <GrundyTable s={s} />
          <p className="text-sm text-muted">Ô có dấu sao là thế thua (g = 0): người phải đi từ đó thua nếu đối thủ chơi đúng.</p>
        </div>
      )}
      {phase1 ? <MoveGraph s={s} /> : <XorTable s={s} />}
      {s.done && <p className="text-[0.95rem]">{s.X === 0 ? 'X = 0: An (đi trước) thua.' : <>X ≠ 0: An thắng. Nước thắng: {s.move}.</>}</p>}
    </div>
  );
}
