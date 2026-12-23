import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import type { I1Input, I1State } from './trace';

const CHUNK = 14;

export function I1View({ step }: ViewProps<I1Input, I1State, undefined>) {
  const s = step.state;
  if (!s.s) return <p className="text-sm">{step.message}</p>;
  const letters = s.cnt.map((x, c) => ({ x, c })).filter((o) => o.x > 0);
  const roles = new Map<string, Role>();
  letters.forEach((o, k) => {
    if (o.c === s.best && step.anchor !== 'dem' && step.anchor !== 'tach' && step.anchor !== 'doi-xung') roles.set(`0,${k}`, 'ket-qua');
  });
  return (
    <div className="space-y-3">
      {Array.from({ length: Math.ceil(s.s.length / CHUNK) }, (_, k) => {
        const from = k * CHUNK;
        const part = [...s.s.slice(from, from + CHUNK)];
        return (
          <ArrayView
            key={k}
            values={part.map((ch) => (ch === ' ' ? '␣' : ch))}
            roles={s.roles.slice(from, from + CHUNK)}
            pointers={s.ptr.filter((p) => p.index >= from && (p.index < from + CHUNK || (p.index === s.s.length && from + CHUNK >= s.s.length))).map((p) => ({ ...p, index: p.index - from }))}
            indexLabel={(i) => String(from + i)}
            cell={40}
            maxScale={1}
            title={`Ký tự ${from}..${from + part.length - 1} của dòng; ␣ là dấu cách; từ viền dày là từ đối xứng`}
          />
        );
      })}
      {letters.length > 0 && (
        <GridView values={[letters.map((o) => String(o.x))]} roles={roles} rowHeaders={['số lần']} colHeaders={letters.map((o) => String.fromCharCode(97 + o.c))} cellW={38} cellH={30} title="Bảng tần suất các chữ đã gặp" />
      )}
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">Số từ: </span>
          <span className="font-mono font-bold">{s.words}</span>
        </div>
        <div>
          <span className="text-muted">Từ đối xứng: </span>
          <span className="font-mono font-bold">{s.pal}</span>
        </div>
      </div>
    </div>
  );
}
