import katex from 'katex';
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { collectSteps } from '../../engine/collect';
import { saveQuiz, useProgress } from '../../engine/progress';
import timings from '../../generated/timings.json';
import type { Example, QuizQ } from '../../lessons/types';
import { CopyButton } from '../CodePanel';
import { highlightLine, type Lang } from '../highlight';
import type { AnySimDef } from '../sim-types';

export const LessonCtx = createContext<{ code: string }>({ code: '' });

export const SECTIONS = [
  { id: 'thong-tin', title: 'Thông tin nhanh' },
  { id: 'bai-toan', title: 'Bài toán mở đầu' },
  { id: 'y-tuong', title: 'Từ cách ngây thơ đến ý tưởng chính' },
  { id: 'mo-phong', title: 'Mô phỏng' },
  { id: 'chay-tay', title: 'Chạy tay' },
  { id: 'vi-sao-dung', title: 'Vì sao đúng' },
  { id: 'do-phuc-tap', title: 'Độ phức tạp' },
  { id: 'cai-dat', title: 'Cài đặt' },
  { id: 'loi-hay-gap', title: 'Lỗi hay gặp' },
  { id: 'dau-hieu', title: 'Dấu hiệu nhận biết' },
  { id: 'luyen-tap', title: 'Luyện tập' },
  { id: 'tu-kiem-tra', title: 'Tự kiểm tra' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];

export function Sec({ id, children }: { id: SectionId; children: ReactNode }) {
  const n = SECTIONS.findIndex((s) => s.id === id) + 1;
  const title = SECTIONS[n - 1].title;
  return (
    <section id={id} aria-labelledby={`h-${id}`} className="scroll-mt-20 py-8 border-t border-line">
      <h2 id={`h-${id}`} className="text-[1.5rem] leading-tight font-bold mb-4 flex items-baseline gap-3">
        <span className="font-mono text-accent text-base tabular-nums w-7 shrink-0">{n}</span>
        {title}
      </h2>
      <div className="md:pl-10">{children}</div>
    </section>
  );
}

/** Công thức trong dòng. */
export function M({ children }: { children: string }) {
  const html = useMemo(() => katex.renderToString(children, { throwOnError: false }), [children]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Công thức đứng riêng một dòng. */
export function MB({ children }: { children: string }) {
  const html = useMemo(() => katex.renderToString(children, { throwOnError: false, displayMode: true }), [children]);
  return <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Snippet({ code, lang = 'cpp', label }: { code: string; lang?: Lang; label?: string }) {
  const lines = code.replace(/\n$/, '').split('\n');
  return (
    <div className="border border-line rounded-lg bg-code overflow-hidden my-3">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-line bg-paper text-sm">
        <span className="text-muted">{label ?? (lang === 'cpp' ? 'C++' : 'Python')}</span>
        <CopyButton text={code} />
      </div>
      <pre className="code-view overflow-x-auto px-3 py-2">
        {lines.map((l, i) => (
          <div key={i} className="code-tx" dangerouslySetInnerHTML={{ __html: highlightLine(l, lang) || ' ' }} />
        ))}
      </pre>
    </div>
  );
}

export function Examples({ examples, file }: { examples: Example[]; file: string }) {
  return (
    <div className="grid gap-3 my-3">
      {examples.map((ex, i) => (
        <div key={i} className="grid sm:grid-cols-2 border border-line rounded-lg overflow-hidden">
          <div className="min-w-0">
            <div className="px-3 py-1 text-sm font-mono border-b border-line bg-paper">{file}.INP</div>
            <pre className="font-mono text-sm px-3 py-2 bg-code overflow-x-auto">{ex.input.trimEnd()}</pre>
          </div>
          <div className="min-w-0 sm:border-l border-t sm:border-t-0 border-line">
            <div className="px-3 py-1 text-sm font-mono border-b border-line bg-paper">{file}.OUT</div>
            <pre className="font-mono text-sm px-3 py-2 bg-code overflow-x-auto">{ex.output.trimEnd()}</pre>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Problem({ name, file, children }: { name: string; file: string; children: ReactNode }) {
  return (
    <div className="border border-line rounded-lg bg-paper p-4 prose-ctq !max-w-none">
      <p className="font-semibold text-lg !mt-0">
        {name}{' '}
        <span className="font-mono text-sm text-muted">
          ({file}.CPP / {file}.PY, {file}.INP, {file}.OUT, 1 giây, 256 MB)
        </span>
      </p>
      {children}
    </div>
  );
}

export function Mistake({ title, wrong, right, why, lang = 'cpp' }: { title: string; wrong: string; right: string; why: ReactNode; lang?: Lang }) {
  return (
    <div className="my-5">
      <h3 className="font-semibold text-[1.08rem] mb-1">{title}</h3>
      <div className="text-[0.97rem] prose-ctq">{why}</div>
      <div className="grid md:grid-cols-2 gap-3">
        <Snippet code={wrong} lang={lang} label="Sai" />
        <Snippet code={right} lang={lang} label="Sửa" />
      </div>
    </div>
  );
}

export interface PracticeItem {
  title: string;
  level: string;
  statement: ReactNode;
  hints: ReactNode[];
  solution: ReactNode;
}

function PracticeCard({ item, idx }: { item: PracticeItem; idx: number }) {
  const [shown, setShown] = useState(0);
  const [sol, setSol] = useState(false);
  return (
    <li className="border border-line rounded-lg bg-paper p-4">
      <p className="font-semibold">
        Bài {idx + 1}. {item.title} <span className="text-sm font-normal text-muted">({item.level})</span>
      </p>
      <div className="prose-ctq !max-w-none">{item.statement}</div>
      <div className="mt-2 flex flex-col gap-2">
        {item.hints.slice(0, shown).map((h, i) => (
          <div key={i} className="text-[0.97rem] border-l-2 border-accent pl-3">
            <span className="font-medium">Gợi ý {i + 1}. </span>
            {h}
          </div>
        ))}
        {sol && <div className="text-[0.97rem] border-l-2 border-[var(--r-da-chot-s)] pl-3 prose-ctq !max-w-none">{item.solution}</div>}
      </div>
      <div className="flex flex-wrap gap-2 mt-3">
        {shown < item.hints.length && (
          <button type="button" onClick={() => setShown(shown + 1)} className="min-h-11 px-3 rounded-md border border-line text-sm hover:border-accent">
            Mở gợi ý {shown + 1}/{item.hints.length}
          </button>
        )}
        <button type="button" onClick={() => setSol(!sol)} aria-expanded={sol} className="min-h-11 px-3 rounded-md border border-line text-sm hover:border-accent">
          {sol ? 'Ẩn lời giải' : 'Xem lời giải'}
        </button>
      </div>
    </li>
  );
}

export function Practice({ items }: { items: PracticeItem[] }) {
  return (
    <ol className="flex flex-col gap-3">
      {items.map((it, i) => (
        <PracticeCard key={i} item={it} idx={i} />
      ))}
    </ol>
  );
}

export function Quiz({ questions }: { questions: QuizQ[] }) {
  const { code } = useContext(LessonCtx);
  const progress = useProgress();
  const [pick, setPick] = useState<(number | null)[]>(() => questions.map(() => null));
  const [checked, setChecked] = useState(false);
  const score = pick.filter((p, i) => p === questions[i].answer).length;
  const best = progress.quiz[code];
  return (
    <div>
      <ol className="flex flex-col gap-4">
        {questions.map((q, i) => (
          <li key={i} className="border border-line rounded-lg bg-paper p-4">
            <fieldset>
              <legend className="font-semibold mb-2">
                Câu {i + 1}. {q.q}
              </legend>
              <div className="flex flex-col gap-1.5">
                {q.options.map((o, j) => {
                  const mark = checked ? (j === q.answer ? 'border-[var(--c-ok)] bg-[var(--r-da-chot-f)]' : pick[i] === j ? 'border-[var(--c-bad)] bg-[var(--r-ket-qua-f)]' : '') : '';
                  return (
                    <label key={j} className={`flex items-start gap-2 min-h-11 px-3 py-2 rounded-md border border-line cursor-pointer ${mark}`}>
                      <input
                        type="radio"
                        name={`q-${code}-${i}`}
                        checked={pick[i] === j}
                        disabled={checked}
                        onChange={() => setPick(pick.map((p, k) => (k === i ? j : p)))}
                        className="mt-1.5 accent-[var(--c-accent)]"
                      />
                      <span>
                        {o}
                        {checked && j === q.answer && <span className="sr-only"> (đáp án đúng)</span>}
                      </span>
                    </label>
                  );
                })}
              </div>
              {checked && (
                <p className="mt-2 text-[0.97rem]">
                  <span className={`font-semibold ${pick[i] === q.answer ? 'text-ok' : 'text-bad'}`}>{pick[i] === q.answer ? 'Đúng. ' : 'Chưa đúng. '}</span>
                  {q.explain}
                </p>
              )}
            </fieldset>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-3 mt-4" aria-live="polite">
        {!checked ? (
          <button
            type="button"
            disabled={pick.some((p) => p === null)}
            onClick={() => {
              setChecked(true);
              saveQuiz(code, score, questions.length);
            }}
            className="min-h-11 px-4 rounded-md bg-accent text-accent-ink font-medium disabled:opacity-50"
          >
            Chấm bài
          </button>
        ) : (
          <>
            <p className="font-semibold">
              Đúng {score}/{questions.length} câu.
            </p>
            <button
              type="button"
              onClick={() => {
                setChecked(false);
                setPick(questions.map(() => null));
              }}
              className="min-h-11 px-3 rounded-md border border-line"
            >
              Làm lại
            </button>
          </>
        )}
        {best && <p className="text-sm text-muted">Điểm cao nhất đã lưu: {best.score}/{best.total}.</p>}
      </div>
    </div>
  );
}

/**
 * Bảng chạy tay sinh từ chính generator của mô phỏng: chắc chắn khớp với mô phỏng.
 * anchors: chỉ lấy các bước có neo này. cols: tên biến cần hiện.
 */
export function HandTrace({ def, input, opts = {}, anchors, cols, caption }: { def: AnySimDef; input: string; opts?: Record<string, string>; anchors: string[]; cols: string[]; caption: string }) {
  const rows = useMemo(() => {
    const r = def.parse(input);
    if (!r.ok) return [];
    const all: Record<string, string> = {};
    for (const o of def.options ?? []) all[o.id] = o.choices[0].value;
    const { steps } = collectSteps(def.trace(r.value, { ...all, ...opts }));
    return steps.map((s, i) => ({ s, i })).filter(({ s }) => anchors.includes(s.anchor));
  }, [def, input, opts, anchors]);
  return (
    <div className="overflow-x-auto my-3 border border-line rounded-lg bg-paper">
      <table className="w-full text-sm">
        <caption className="text-left px-3 py-2 text-muted">{caption}</caption>
        <thead>
          <tr className="border-y border-line bg-code">
            <th scope="col" className="px-3 py-1.5 text-left">Bước</th>
            {cols.map((c) => (
              <th key={c} scope="col" className="px-3 py-1.5 text-left font-mono">
                {c}
              </th>
            ))}
            <th scope="col" className="px-3 py-1.5 text-left">Diễn giải</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ s, i }) => (
            <tr key={i} className="border-b border-line align-top">
              <td className="px-3 py-1.5 font-mono tabular-nums">{i + 1}</td>
              {cols.map((c) => (
                <td key={c} className="px-3 py-1.5 font-mono whitespace-nowrap">
                  {s.vars[c] ?? ''}
                </td>
              ))}
              <td className="px-3 py-1.5 min-w-64">{s.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Ảnh tĩnh của một bước mô phỏng (mặc định bước cuối), vẽ bằng chính khung vẽ của bài. */
export function Snapshot({ def, input, opts = {}, at = -1, caption }: { def: AnySimDef; input: string; opts?: Record<string, string>; at?: number; caption: string }) {
  const data = useMemo(() => {
    const r = def.parse(input);
    if (!r.ok) return null;
    const all: Record<string, string> = {};
    for (const o of def.options ?? []) all[o.id] = o.choices[0].value;
    const { steps } = collectSteps(def.trace(r.value, { ...all, ...opts }));
    const k = at < 0 ? steps.length + at : at;
    return { step: steps[k], input: r.value };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [def, input, at]);
  if (!data?.step) return null;
  const View = def.View;
  return (
    <figure className="my-3">
      <div className="o-li rounded-lg border border-line py-3 pr-3 pl-10 overflow-x-auto">
        <View step={data.step} input={data.input} aux={def.initialAux} />
      </div>
      <figcaption className="text-sm text-muted mt-1">{caption}</figcaption>
    </figure>
  );
}

interface TimingRow {
  test: string;
  runs: { label: string; ms: number | null; timeout: boolean }[];
  at: string;
  env?: string;
}

/** Thời gian đo thật bởi npm run verify trên bộ dữ liệu lớn nhất. */
export function Timing() {
  const { code } = useContext(LessonCtx);
  const t = (timings as unknown as Record<string, TimingRow>)[code];
  if (!t) return <p className="text-sm text-muted">Chưa có số đo. Chạy npm run verify để đo.</p>;
  const fmt = (ms: number | null) => (ms === null ? 'không chạy được' : ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(2).replace('.', ',')} giây`);
  const [y, m, d] = t.at.split('-');
  return (
    <div className="border border-line rounded-lg bg-paper p-3 my-3 text-[0.97rem]">
      <p className="font-medium">
        Đo thật trên máy soạn bài ngày {d}/{m}/{y}{t.env ? ` (${t.env})` : ''}, bộ dữ liệu {t.test}:
      </p>
      <ul className="mt-1 list-disc pl-5">
        {t.runs.map((r) => (
          <li key={r.label}>
            {r.label}: {r.timeout ? 'quá 10 giây, dừng đo' : fmt(r.ms)}
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted mt-1">Thời gian gồm cả đọc dữ liệu và in kết quả. Máy chấm có thể nhanh hoặc chậm hơn vài lần.</p>
    </div>
  );
}

export function Callout({ children, tone = 'note' }: { children: ReactNode; tone?: 'note' | 'warn' }) {
  return (
    <div className={`my-3 border-l-4 pl-3 py-1 ${tone === 'warn' ? 'border-[var(--r-ket-qua-s)]' : 'border-[var(--r-dang-xet-s)]'}`}>
      {children}
    </div>
  );
}
