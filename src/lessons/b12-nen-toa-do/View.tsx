import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { RoleBox } from '../../renderers/RoleBox';
import type { B12Input, B12State } from './trace';

const W = 640;
const PAD = 20;

function NumberLine({ s }: { s: B12State }) {
  // trục co giãn theo tọa độ lớn nhất để các đoạn ngắn vẫn nhìn rõ
  const maxV = Math.max(...s.segs.map(([, r]) => r + 1));
  const axisMax = Math.max(10, Math.ceil((maxV + 1) / 10) * 10);
  const X = (v: number) => PAD + (v / axisMax) * (W - 2 * PAD);
  const ticks = Array.from({ length: 6 }, (_, i) => Math.round((axisMax * i) / 5));
  const rowH = 18;
  const top = 10;
  const axisY = top + s.segs.length * rowH + 14;
  const showVals = s.stage !== 'gom' && s.stage !== 'sap-xep';
  const H = axisY + (showVals ? 52 : 24);
  const zone = s.stage === 'quet' && s.t >= 0 ? [s.vals[s.t], s.vals[s.t + 1]] : null;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[44rem]" role="img" aria-label="Trục số thật với các đoạn và các mốc">
      {zone && <rect x={X(zone[0])} y={top - 4} width={X(zone[1]) - X(zone[0])} height={axisY - top + 8} className="svg-zone" />}
      {s.segs.map(([l, r], i) => {
        const role: Role = s.seg === i ? 'dang-xet' : zone && l <= zone[0] && zone[0] <= r ? 'so-sanh' : 'chua-xet';
        return <RoleBox key={i} x={X(l)} y={top + i * rowH} w={Math.max(4, X(r + 1) - X(l))} h={rowH - 5} role={role} rx={3} />;
      })}
      <line x1={X(0)} x2={X(axisMax)} y1={axisY} y2={axisY} className="svg-ink-stroke" strokeWidth={1.5} />
      {ticks.map((v) => (
        <text key={v} x={X(v)} y={axisY + 14} textAnchor="middle" fontSize={10} className="svg-muted">
          {v}
        </text>
      ))}
      {showVals &&
        s.vals.map((v, i) => (
          <g key={i}>
            <line x1={X(v)} x2={X(v)} y1={top - 4} y2={axisY + 4} className="svg-accent" stroke="currentColor" strokeDasharray="2 3" />
            <text x={X(v)} y={axisY + (i % 2 === 0 ? 30 : 44)} textAnchor="middle" fontSize={11} className="svg-accent" fill="currentColor" fontWeight={600}>
              #{i}={v}
            </text>
          </g>
        ))}
    </svg>
  );
}

export function B12View({ step }: ViewProps<B12Input, B12State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const pick = (prefix: string, len: number) => Array.from({ length: len }, (_, i) => rm.get(`${prefix}:${i}`));
  const showRaw = s.stage === 'gom' || s.stage === 'sap-xep' || s.stage === 'khu-trung';
  const cur = s.seg >= 0 && s.mapped[s.seg] ? s.mapped[s.seg] : null;
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted">Trục thật: mỗi thanh là một đoạn [l, r]; vạch gạch là mốc sau khi nén, nhãn #i là chỉ số.</p>
      <NumberLine s={s} />
      {showRaw && (
        <ArrayView
          values={s.raw}
          roles={pick('raw', s.raw.length)}
          cell={38}
          title={s.stage === 'gom' ? 'Các mốc đã gom (l và r + 1)' : s.stage === 'sap-xep' ? 'Các mốc đã sắp xếp' : 'Ô mờ là giá trị trùng, bị bỏ'}
        />
      )}
      {s.vals.length > 0 && (
        <ArrayView
          values={s.vals}
          roles={pick('vals', s.vals.length)}
          pointers={cur ? [{ index: cur[0], label: 'x' }, { index: cur[1], label: 'y' }] : s.stage === 'quet' && s.t >= 0 ? [{ index: s.t, label: 't' }] : []}
          cell={40}
          title="vals: chỉ số → tọa độ thật"
        />
      )}
      {s.D.length > 0 && <ArrayView values={s.D} roles={pick('D', s.D.length)} cell={40} title="Mảng hiệu D trên chỉ số" />}
      {(s.stage === 'quet' || s.stage === 'xong') && (
        <p className="text-sm">
          Số phủ hiện tại <b>{s.cur}</b>, lớn nhất <b>{s.best}</b>, điểm được phủ <b>{s.covered}</b>
        </p>
      )}
    </div>
  );
}
