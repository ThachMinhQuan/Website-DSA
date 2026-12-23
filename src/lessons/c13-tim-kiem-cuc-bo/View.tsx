import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { C13Input, C13State } from './trace';

function History({ data }: { data: number[] }) {
  if (data.length < 2) return null;
  const pts = data.slice(-300);
  const W = 360;
  const H = 90;
  const max = Math.max(1, ...pts);
  const x = (i: number) => 6 + (i * (W - 12)) / Math.max(1, pts.length - 1);
  const y = (v: number) => H - 6 - (v * (H - 18)) / max;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W * 1.3 }} role="img" aria-label="Số cặp hậu tấn công nhau theo từng bước">
      <line x1={6} x2={W - 6} y1={y(0)} y2={y(0)} className="svg-muted" stroke="currentColor" strokeOpacity={0.3} />
      <polyline fill="none" stroke="currentColor" strokeWidth={1.6} points={pts.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
      <text x={6} y={11} fontSize={10} className="svg-muted">
        {max}
      </text>
      <text x={W - 6} y={y(pts[pts.length - 1]) - 4} fontSize={10} textAnchor="end">
        {pts[pts.length - 1]}
      </text>
    </svg>
  );
}

export function C13View({ step }: ViewProps<C13Input, C13State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.n;
  const bad = new Set(s.bad);
  const values: string[][] = [];
  const roles = new Map<string, Role>();
  for (let r = 0; r < n && s.col.length; r++) {
    const row: string[] = [];
    for (let c = 0; c < n; c++) {
      const key = `${r},${c}`;
      const isQ = s.col[r] === c;
      if (isQ) row.push('♛');
      else if (r === s.row && s.rowCost) row.push(String(s.rowCost[c]));
      else row.push('');
      const m = rm.get(`q:${key}`) ?? (r === s.row && s.rowCost ? rm.get(`cost:${c}`) : undefined);
      if (m) roles.set(key, m);
      else if (isQ) roles.set(key, bad.has(r) ? 'so-sanh' : 'da-chot');
    }
    values.push(row);
  }
  return (
    <div className="space-y-3">
      {values.length > 0 && (
        <div className="w-full max-w-sm">
          <GridView
            values={values}
            roles={roles}
            rowHeaders={Array.from({ length: n }, (_, i) => `hàng ${i + 1}`)}
            colHeaders={Array.from({ length: n }, (_, i) => String(i + 1))}
            cellW={n <= 8 ? 34 : 28}
            cellH={n <= 8 ? 34 : 28}
            title={`Bàn ${n} × ${n}`}
          />
          <p className="text-xs text-muted mt-1">Hậu viền gạch là hậu đang bị tấn công. Số trên hàng đang xét là số hậu sẽ tấn công nếu đặt vào ô đó.</p>
        </div>
      )}
      <div className="w-full max-w-md text-sm space-y-1">
        <p className="font-semibold">Số cặp hậu tấn công nhau theo từng bước</p>
        <History data={s.history} />
        {s.temp !== null && (
          <p>
            Nhiệt độ: <span className="font-mono">{s.temp.toFixed(3)}</span> (giảm 0,5% mỗi bước)
          </p>
        )}
        <p>
          Số lần làm lại: <span className="font-mono">{s.restarts}</span>
        </p>
      </div>
    </div>
  );
}
