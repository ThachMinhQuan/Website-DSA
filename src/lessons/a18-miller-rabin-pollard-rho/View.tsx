import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { RoleBox } from '../../renderers/RoleBox';
import type { A18Input, A18State } from './trace';

function MrTable({ s, anchor }: { s: A18State; anchor: string }) {
  if (!s.d) return null;
  const nm1 = String(BigInt(s.n) - 1n);
  const C = Math.max(1, ...s.rows.map((r) => r.seq.length));
  const values = s.rows.map((r) => r.seq.map((v) => (v === nm1 ? 'n−1' : v)));
  const roles = new Map<string, Role>();
  s.rows.forEach((r, i) =>
    r.seq.forEach((v, j) => {
      const last = j === r.seq.length - 1;
      let role: Role = 'chua-xet';
      if (v === nm1) role = 'ket-qua';
      else if (v === '1') role = 'da-chot';
      if (last && r.verdict === 'hop') role = 'loai';
      else if (last && i === s.rows.length - 1 && !s.done && anchor !== 'mr-qua' && role === 'chua-xet') role = 'dang-xet';
      roles.set(`${i},${j}`, role);
    }),
  );
  const big = Math.max(3, ...values.flat().map((v) => v.length));
  const colHeaders = Array.from({ length: C }, (_, j) => (j === 0 ? 'a^d' : `a^(2^${j}·d)`));
  return (
    <div className="min-w-0">
      <GridView
        values={values}
        roles={roles}
        rowHeaders={s.rows.map((r) => `a = ${r.a}${r.verdict === 'qua' ? ' ✓' : r.verdict === 'hop' ? ' ✗' : ''}`)}
        colHeaders={colHeaders}
        cellW={Math.max(56, big * 8.5 + 14)}
        cellH={30}
        title="Bảng Miller-Rabin: mỗi hàng một cơ số, các cột là a^d bình phương liên tiếp theo modulo n"
      />
    </div>
  );
}

function RhoPicture({ s }: { s: A18State }) {
  const L = s.rhoSeq.length;
  if (L === 0) return null;
  if (s.mu < 0)
    return (
      <p className="text-sm text-muted">
        Dãy theo modulo p = {s.p} dài hơn 400 phần tử nên không vẽ hết. Thử n nhỏ hơn để thấy chữ ρ.
      </p>
    );
  const mu = s.mu;
  const lam = L - mu;
  const labels = L <= 36;
  const box = labels ? Math.max(26, Math.max(...s.rhoSeq.map((v) => v.length)) * 8 + 10) : 7;
  const gap = labels ? box + 10 : 9;
  const R = Math.max(labels ? 46 : 30, (lam * gap) / (2 * Math.PI));
  const pad = labels ? box / 2 + 34 : 30;
  const cx = R + pad;
  const cy = R + pad;
  const width = 2 * (R + pad);
  const height = cy + R + mu * gap + pad;
  const pos = (k: number): [number, number] => {
    if (k < mu) return [cx, cy + R + (mu - k) * gap];
    const t = (k - mu) % lam;
    const ang = Math.PI / 2 + (2 * Math.PI * t) / lam;
    return [cx + R * Math.cos(ang), cy + R * Math.sin(ang)];
  };
  const idx = (k: number) => (k < mu ? k : mu + ((k - mu) % lam));
  const tort = idx(s.iter);
  const hare = idx(2 * s.iter);
  const roleOf = (k: number): Role => {
    if (k === tort && k === hare && s.iter > 0) return 'ket-qua';
    if (k === tort) return 'dang-xet';
    if (k === hare) return 'so-sanh';
    return 'chua-xet';
  };
  const pts = s.rhoSeq.map((_, k) => pos(k));
  const lines = pts.map((p, k) => {
    const q = k + 1 < L ? pts[k + 1] : pos(mu);
    return <line key={k} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} className="svg-line" strokeWidth={1.2} />;
  });
  return (
    <div className="grid gap-1">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: Math.min(width * 1.3, 520) }} role="img" aria-label={`Dãy x_i mod ${s.p}: đuôi dài ${mu}, vòng dài ${lam}`}>
        {lines}
        {pts.map(([x, y], k) => {
          const role = roleOf(k);
          if (labels) return <RoleBox key={k} x={x - box / 2} y={y - 12} w={box} h={24} rx={12} role={role} text={s.rhoSeq[k]} fontSize={12} />;
          return <circle key={k} cx={x} cy={y} r={role === 'chua-xet' ? 2.5 : 6} className={`mk-${role}`} />;
        })}
        <text x={6} y={16} fontSize={12} className="svg-muted">
          x_i mod {s.p}
        </text>
      </svg>
      <p className="text-sm">
        Đuôi dài {mu}, vòng dài {lam}. <b style={{ color: 'var(--r-dang-xet-s)' }}>Rùa</b> ở x<sub>{s.iter}</sub>, <b style={{ color: 'var(--r-so-sanh-s)' }}>thỏ</b> ở x
        <sub>{2 * s.iter}</sub>. Khi hai con đứng cùng một chỗ trên vòng, p chia hết x − y và gcd lộ ra ước.
      </p>
    </div>
  );
}

export function A18View({ step }: ViewProps<A18Input, A18State, undefined>) {
  const s = step.state;
  if (s.mode === 'mr')
    return (
      <div className="grid gap-3">
        <div className="font-mono text-[0.95rem]">
          n = {s.n}
          {s.d && (
            <>
              {' '}
              · n − 1 = 2^{s.s} · {s.d}
            </>
          )}
        </div>
        <MrTable s={s} anchor={step.anchor} />
      </div>
    );
  return (
    <div className="grid gap-3">
      <div className="font-mono text-[0.95rem] grid gap-1">
        <div>
          Đã tìm được thừa số nguyên tố: <b>{s.found.length ? s.found.join(', ') : '–'}</b>
        </div>
        <div>Còn chờ phân tích: {s.pending.length ? s.pending.join(', ') : '–'}</div>
        {s.cur && (
          <div>
            Đang xét n = <b>{s.cur}</b>
            {s.c && <> · f(v) = v² + {s.c}</>}
          </div>
        )}
      </div>
      {s.cur && <RhoPicture s={s} />}
    </div>
  );
}
