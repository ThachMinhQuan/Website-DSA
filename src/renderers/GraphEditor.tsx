import { useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { edgeGeometry, ensurePositions, GH, GW, NODE_R, type GraphData, type Positions } from './graph';

type Tool = 'move' | 'node' | 'edge' | 'delete';

interface Props {
  data: GraphData;
  pos: Positions;
  maxN: number;
  onChange(d: GraphData, pos: Positions): void;
  onPos(p: Positions): void;
  allowNegative?: boolean;
  /** false: cạnh không có trọng số (luôn ghi w = 1, không hiện ô trọng số) */
  weighted?: boolean;
}

const TOOLS: { id: Tool; label: string; hint: string }[] = [
  { id: 'move', label: 'Kéo đỉnh', hint: 'Kéo một đỉnh để đổi chỗ.' },
  { id: 'node', label: 'Thêm đỉnh', hint: 'Bấm vào chỗ trống để thêm đỉnh mới.' },
  { id: 'edge', label: 'Thêm cạnh', hint: 'Bấm đỉnh đầu rồi đỉnh cuối. Cạnh mới lấy trọng số ở ô bên cạnh.' },
  { id: 'delete', label: 'Xóa', hint: 'Bấm vào đỉnh hoặc cạnh cần xóa. Xóa đỉnh thì các đỉnh số lớn hơn lùi xuống một số.' },
];

/** Sửa đồ thị bằng chuột hoặc chạm. Mọi thay đổi được báo ra ngoài để đồng bộ với ô nhập danh sách cạnh. */
export function GraphEditor({ data, pos: rawPos, maxN, onChange, onPos, allowNegative, weighted = true }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tool, setTool] = useState<Tool>('move');
  const [drag, setDrag] = useState<number | null>(null);
  const [from, setFrom] = useState<number | null>(null);
  const [weight, setWeight] = useState('1');
  const [note, setNote] = useState('');
  const pos = ensurePositions(data.n, rawPos);
  const geo = edgeGeometry(data.edges, pos);

  const toSvg = (e: { clientX: number; clientY: number }) => {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const m = svg.getScreenCTM();
    const p = m ? pt.matrixTransform(m.inverse()) : pt;
    return { x: Math.max(NODE_R + 2, Math.min(GW - NODE_R - 2, p.x)), y: Math.max(NODE_R + 24, Math.min(GH - NODE_R - 2, p.y)) };
  };

  const removeNode = (k: number) => {
    const edges = data.edges.filter((e) => e.u !== k && e.v !== k).map((e) => ({ u: e.u > k ? e.u - 1 : e.u, v: e.v > k ? e.v - 1 : e.v, w: e.w }));
    const np: Positions = {};
    for (let i = 1; i <= data.n; i++) if (i !== k) np[i > k ? i - 1 : i] = pos[i];
    onChange({ ...data, n: data.n - 1, edges }, np);
  };

  const onNode = (v: number, e: RPointerEvent) => {
    e.stopPropagation();
    if (tool === 'move') {
      setDrag(v);
      svgRef.current?.setPointerCapture(e.pointerId);
    } else if (tool === 'delete') {
      if (data.n <= 1) {
        setNote('Đồ thị cần ít nhất 1 đỉnh.');
        return;
      }
      removeNode(v);
    } else if (tool === 'edge') {
      if (from === null) {
        setFrom(v);
        setNote(`Đã chọn đỉnh ${v}. Bấm đỉnh cuối của cạnh.`);
      } else if (from === v) {
        setFrom(null);
        setNote('Đã bỏ chọn.');
      } else {
        const w = weighted ? Number(weight) : 1;
        if (!Number.isInteger(w) || (!allowNegative && w < 0) || Math.abs(w) > 999) {
          setNote(`Trọng số phải là số nguyên${allowNegative ? '' : ' không âm'}, trị tuyệt đối không quá 999.`);
          return;
        }
        const edges = [...data.edges];
        const arrow = data.directed ? '→' : '–';
        const same = edges.findIndex((x) => (x.u === from && x.v === v) || (!data.directed && x.u === v && x.v === from));
        if (same >= 0 && !weighted) {
          setNote(`Đã có cạnh ${from} ${arrow} ${v}.`);
          setFrom(null);
          return;
        }
        if (same >= 0) edges[same] = { u: edges[same].u, v: edges[same].v, w };
        else edges.push({ u: from, v, w });
        onChange({ ...data, edges }, pos);
        setNote(same >= 0 ? `Đã đổi trọng số cạnh ${from} ${arrow} ${v} thành ${w}.` : `Đã thêm cạnh ${from} ${arrow} ${v}${weighted ? `, trọng số ${w}` : ''}.`);
        setFrom(null);
      }
    }
  };

  const onBackground = (e: RPointerEvent) => {
    if (tool === 'node') {
      if (data.n >= maxN) {
        setNote(`Tối đa ${maxN} đỉnh để hình còn đọc được.`);
        return;
      }
      const p = toSvg(e);
      onChange({ ...data, n: data.n + 1 }, { ...pos, [data.n + 1]: p });
      setNote(`Đã thêm đỉnh ${data.n + 1}.`);
    } else if (tool === 'edge') {
      setFrom(null);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-2" role="toolbar" aria-label="Công cụ sửa đồ thị">
        {TOOLS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tool === t.id}
            onClick={() => {
              setTool(t.id);
              setFrom(null);
              setNote(t.hint);
            }}
            className={`min-h-11 px-3 rounded-md border text-sm ${tool === t.id ? 'bg-accent text-accent-ink border-accent' : 'border-line bg-paper hover:border-accent'}`}
          >
            {t.label}
          </button>
        ))}
        {tool === 'edge' && weighted && (
          <label className="flex items-center gap-2 text-sm">
            Trọng số
            <input
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              inputMode="numeric"
              className="w-20 min-h-11 px-2 rounded-md border border-line bg-paper font-mono"
            />
          </label>
        )}
      </div>
      <p className="text-sm text-muted min-h-6" aria-live="polite">
        {note || TOOLS.find((t) => t.id === tool)!.hint}
      </p>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${GW} ${GH}`}
        width="100%"
        className="touch-none select-none border border-dashed border-line rounded-md"
        style={{ maxWidth: GW * 1.5 }}
        role="application"
        aria-label="Vùng sửa đồ thị"
        onPointerDown={onBackground}
        onPointerMove={(e) => {
          if (drag !== null) onPos({ ...pos, [drag]: toSvg(e) });
        }}
        onPointerUp={() => setDrag(null)}
        onPointerCancel={() => setDrag(null)}
      >
        <defs>
          <marker id="ge-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="mk-chua-xet" />
          </marker>
        </defs>
        {data.edges.map((e, k) => {
          const g = geo[k];
          if (!g) return null;
          return (
            <g
              key={k}
              onPointerDown={(ev) => {
                if (tool !== 'delete') return;
                ev.stopPropagation();
                onChange({ ...data, edges: data.edges.filter((_, j) => j !== k) }, pos);
                setNote(`Đã xóa cạnh ${e.u} → ${e.v}.`);
              }}
              style={{ cursor: tool === 'delete' ? 'pointer' : undefined }}
            >
              <path d={g.d} stroke="transparent" strokeWidth={16} fill="none" />
              <path d={g.d} className="re" markerEnd={data.directed ? 'url(#ge-arrow)' : undefined} />
              {weighted && (
                <text x={g.lx} y={g.ly + 4} textAnchor="middle" fontSize={13} fontWeight={600} className="rt" style={{ paintOrder: 'stroke', stroke: 'var(--c-paper)', strokeWidth: 5 }}>
                  {e.w}
                </text>
              )}
            </g>
          );
        })}
        {Array.from({ length: data.n }, (_, i) => i + 1).map((v) => (
          <g key={v} onPointerDown={(e) => onNode(v, e)} style={{ cursor: tool === 'move' ? 'grab' : 'pointer' }}>
            <circle cx={pos[v].x} cy={pos[v].y} r={NODE_R + 6} fill="transparent" />
            <circle cx={pos[v].x} cy={pos[v].y} r={NODE_R} className={`rb ${from === v ? 'rb-dang-xet' : 'rb-chua-xet'}`} />
            <text x={pos[v].x} y={pos[v].y + 5} textAnchor="middle" fontSize={15} fontWeight={700} className="rt">
              {v}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
