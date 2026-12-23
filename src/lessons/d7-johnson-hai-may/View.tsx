import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { RoleBox } from '../../renderers/RoleBox';
import type { D7Input, D7State } from './trace';

export function D7View({ step }: ViewProps<D7Input, D7State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.jobs.length) return <p className="text-sm">Xong lúc {s.t2}{s.best !== null ? ` (Johnson: ${s.best})` : ''}</p>;

  const roles = new Map<string, Role>();
  s.jobs.forEach((j, c) => {
    const r = rm.get(`j:${j.id}`) ?? (j.s2 >= 0 ? 'da-chot' : undefined);
    if (r) for (let row = 0; row < 3; row++) roles.set(`${row},${c}`, r);
  });

  // thang thời gian cố định: thời điểm xong khi làm theo đúng thứ tự đang hiển thị
  let e1 = 0;
  let e2 = 0;
  for (const j of s.jobs) {
    e1 += j.a;
    e2 = Math.max(e2, e1) + j.b;
  }
  const total = Math.max(1, e2, s.t2);
  const W = 540;
  const left = 54;
  const rowH = 40;
  const top = 8;
  const H = top + 2 * rowH + 28;
  const x = (t: number) => left + (t * (W - left - 12)) / total;
  const step10 = total <= 30 ? 1 : total <= 60 ? 5 : Math.ceil(total / 8);
  const ticks = Array.from({ length: Math.floor(total / step10) + 1 }, (_, k) => k * step10);
  return (
    <div className="space-y-3">
      <div className="min-w-0">
        <GridView
          values={[s.jobs.map((j) => String(j.a)), s.jobs.map((j) => String(j.b)), s.jobs.map((j) => (j.early ? 'đầu' : 'sau'))]}
          roles={roles}
          rowHeaders={['a (M1)', 'b (M2)', 'nhóm']}
          colHeaders={s.jobs.map((j) => `v${j.id + 1}`)}
          cellW={44}
          title={s.ordered ? 'Các việc theo thứ tự làm' : 'Các việc theo thứ tự nhập'}
        />
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W * 1.2 }} role="img" aria-label="Biểu đồ Gantt hai máy">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={top} y2={top + 2 * rowH} stroke="currentColor" strokeOpacity={0.08} />
            <text x={x(t)} y={H - 8} fontSize={11} textAnchor="middle" className="svg-muted">
              {t}
            </text>
          </g>
        ))}
        {['máy 1', 'máy 2'].map((m, r) => (
          <text key={m} x={left - 8} y={top + r * rowH + 25} fontSize={12} textAnchor="end" className="svg-muted">
            {m}
          </text>
        ))}
        {s.jobs
          .filter((j) => j.s1 >= 0)
          .map((j) => (
            <RoleBox key={`a${j.id}`} x={x(j.s1)} y={top + 4} w={Math.max(4, x(j.s1 + j.a) - x(j.s1))} h={rowH - 8} rx={4} role={rm.get(`j:${j.id}`) ?? 'da-chot'} text={`v${j.id + 1}`} fontSize={12} />
          ))}
        {s.jobs
          .filter((j) => j.s2 >= 0)
          .map((j) => (
            <RoleBox key={`b${j.id}`} x={x(j.s2)} y={top + rowH + 4} w={Math.max(4, x(j.s2 + j.b) - x(j.s2))} h={rowH - 8} rx={4} role={rm.get(`j:${j.id}`) ?? 'da-chot'} text={`v${j.id + 1}`} fontSize={12} />
          ))}
        {s.t2 > 0 && <line x1={x(s.t2)} x2={x(s.t2)} y1={top - 2} y2={top + 2 * rowH + 2} stroke="currentColor" strokeWidth={2} strokeDasharray="5 4" />}
      </svg>
      {s.best !== null && s.cur < 0 && s.jobs.every((j) => j.s2 >= 0) && (
        <p className="text-sm">
          Thứ tự này xong lúc <b>{s.t2}</b>; quy tắc Johnson xong lúc <b>{s.best}</b>.
        </p>
      )}
    </div>
  );
}
