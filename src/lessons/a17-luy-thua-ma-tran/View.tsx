import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { A17Input, A17State } from './trace';

function MatBox({ name, m, prefix, rm, fallback }: { name: string; m: string[][]; prefix: string; rm: Map<string, Role>; fallback: Role }) {
  const roles = new Map<string, Role>();
  m.forEach((row, i) => row.forEach((v, j) => roles.set(`${i},${j}`, rm.get(`${prefix}:${i},${j}`) ?? (v === '' ? 'chua-xet' : fallback))));
  const big = Math.max(1, ...m.flat().map((v) => v.length));
  return (
    <div className="min-w-0">
      <p className="text-sm font-mono mb-1">{name}</p>
      <GridView values={m} roles={roles} cellW={Math.max(34, big * 9 + 14)} cellH={30} title={`Ma trận ${name}`} />
    </div>
  );
}

export function A17View({ step }: ViewProps<A17Input, A17State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const narrow = s.k === 1 ? 'max-w-[6rem]' : s.k === 2 ? 'max-w-[12rem]' : 'max-w-[17rem]';
  return (
    <div className="grid gap-3">
      <div className="font-mono text-[0.95rem]">
        e = {s.e}
        {s.e !== '0' && <> = {BigInt(s.e).toString(2)}₂</>}
        {s.ans !== null && (
          <>
            {' '}
            · kết quả <b>{s.ans}</b>
          </>
        )}
      </div>
      {s.A && s.B && s.C && s.names ? (
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 max-w-[40rem]">
          <div className={`${narrow} w-full`}>
            <MatBox name={s.names[0]} m={s.A} prefix="A" rm={rm} fallback="chua-xet" />
          </div>
          <span className="text-xl">×</span>
          <div className={`${narrow} w-full`}>
            <MatBox name={s.names[1]} m={s.B} prefix="B" rm={rm} fallback="chua-xet" />
          </div>
          <span className="text-xl">=</span>
          <div className={`${narrow} w-full`}>
            <MatBox name="kết quả" m={s.C} prefix="C" rm={rm} fallback="da-chot" />
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-start gap-4">
          <div className={`${narrow} w-full`}>
            <MatBox name="T" m={s.T} prefix="T" rm={rm} fallback="chua-xet" />
          </div>
          {s.res && (
            <div className={`${narrow} w-full`}>
              <MatBox name="res" m={s.res} prefix="res" rm={rm} fallback={step.anchor === 'nhan-res' ? 'so-sanh' : 'da-chot'} />
            </div>
          )}
          {s.base && (
            <div className={`${narrow} w-full`}>
              <MatBox name="base" m={s.base} prefix="base" rm={rm} fallback={step.anchor === 'binh-phuong' ? 'so-sanh' : 'chua-xet'} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
