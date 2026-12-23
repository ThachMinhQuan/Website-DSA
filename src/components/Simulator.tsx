import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { collectSteps, STEP_LIMIT } from '../engine/collect';
import { rolesUsed } from '../engine/roles';
import type { Mark, PresetKind } from '../engine/types';
import { usePlayer } from '../engine/usePlayer';
import { CodePanel } from './CodePanel';
import { Controls } from './Controls';
import { Legend } from './Legend';
import type { AnySimDef } from './sim-types';
import { VarsPanel } from './VarsPanel';

const KIND_LABEL: Record<PresetKind, string> = { thuong: 'Ví dụ thường', bien: 'Trường hợp biên', 'xau-nhat': 'Trường hợp xấu nhất' };

function encodeOpts(o: Record<string, string>): string {
  return Object.entries(o)
    .map(([k, v]) => `${k}:${v}`)
    .join(',');
}
function decodeOpts(s: string | null, def: AnySimDef): Record<string, string> {
  const out: Record<string, string> = {};
  for (const o of def.options ?? []) out[o.id] = o.choices[0].value;
  if (!s) return out;
  for (const part of s.split(',')) {
    const [k, v] = part.split(':');
    const opt = def.options?.find((o) => o.id === k);
    if (opt && opt.choices.some((c) => c.value === v)) out[k] = v;
  }
  return out;
}

interface Props {
  def: AnySimDef;
  /** Bản thu gọn cho trang chủ: ẩn ô nhập, không đọc tham số trên địa chỉ. */
  compact?: boolean;
}

export function Simulator({ def, compact = false }: Props) {
  const [params] = useSearchParams();
  const init = useMemo(() => {
    const fromUrl = compact ? null : params.get('in');
    const first = def.presets[0];
    let text = first.text;
    let error = '';
    if (fromUrl !== null) {
      const r = def.parse(fromUrl);
      if (r.ok) text = fromUrl;
      else error = `Dữ liệu trong liên kết không hợp lệ (${r.error}). Đang dùng ví dụ có sẵn.`;
    }
    const opts = compact ? decodeOpts(null, def) : decodeOpts(params.get('o'), def);
    if (fromUrl === null && first.options) Object.assign(opts, first.options);
    const step = compact ? 0 : Number(params.get('b') ?? 0) || 0;
    return { text, error, opts, step };
    // chỉ đọc địa chỉ một lần khi mở bài
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [def]);

  const [draft, setDraft] = useState(init.text);
  const [applied, setApplied] = useState(init.text);
  const [opts, setOpts] = useState<Record<string, string>>(init.opts);
  const [error, setError] = useState(init.error);
  const [aux, setAux] = useState(def.initialAux);
  const [editing, setEditing] = useState(false);
  const [predict, setPredict] = useState(false);
  const [present, setPresent] = useState(false);
  const [tab, setTab] = useState<'code' | 'vars'>('code');
  const [linkMsg, setLinkMsg] = useState('');
  const rootRef = useRef<HTMLElement>(null);

  const parsed = useMemo(() => def.parse(applied), [def, applied]);
  const run = useMemo(() => {
    if (!parsed.ok) return null;
    return collectSteps(def.trace(parsed.value, opts), STEP_LIMIT);
  }, [def, parsed, opts]);
  const steps = run?.steps ?? [];
  const allRoles = useMemo(() => rolesUsed(steps.flatMap((s) => s.marks as Mark[])), [steps]);

  // ----- chế độ đoán trước -----
  const [answered, setAnswered] = useState<Set<number>>(new Set());
  const [pending, setPending] = useState<number | null>(null);
  const [choice, setChoice] = useState<number | null>(null);
  const wasPlaying = useRef(false);
  const playingRef = useRef(false);
  useEffect(() => {
    setAnswered(new Set());
    setPending(null);
  }, [run]);

  const guard = useCallback(
    (k: number) => {
      if (!predict) return true;
      const s = steps[k];
      if (!s?.ask || answered.has(k)) return true;
      wasPlaying.current = playingRef.current;
      setPending(k);
      setChoice(null);
      return false;
    },
    [predict, steps, answered],
  );

  const player = usePlayer(steps.length, init.step, guard);
  playingRef.current = player.playing;
  const step = steps[player.index];
  const prev = player.index > 0 ? steps[player.index - 1] : undefined;

  const apply = (text: string, newOpts?: Record<string, string>) => {
    const r = def.parse(text);
    if (!r.ok) {
      setError(r.error);
      return;
    }
    setError('');
    setDraft(text);
    setApplied(text);
    if (newOpts) setOpts((o) => ({ ...o, ...newOpts }));
    player.first();
  };

  // ----- phím tắt -----
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (t.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (pending !== null) return;
      if (e.key === ' ' && t.tagName !== 'BUTTON') {
        e.preventDefault();
        player.toggle();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        player.next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        player.prev();
      } else if (e.key === 'r' || e.key === 'R') {
        player.restart();
      } else if (e.key === 'Escape' && present) {
        togglePresent(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // ----- trình chiếu -----
  const togglePresent = (on: boolean) => {
    setPresent(on);
    if (on) rootRef.current?.requestFullscreen?.().catch(() => undefined);
    else if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
  };
  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement) setPresent(false);
    };
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const copyLink = async () => {
    const q = new URLSearchParams();
    q.set('in', applied);
    if (def.options?.length) q.set('o', encodeOpts(opts));
    q.set('b', String(player.index));
    const url = `${location.origin}${location.pathname}#/bai/${def.lessonCode.toLowerCase()}?${q.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setLinkMsg('Đã chép liên kết tới đúng bài, dữ liệu và bước đang xem.');
    } catch {
      window.prompt('Sao chép liên kết này:', url);
    }
    window.setTimeout(() => setLinkMsg(''), 3000);
  };

  const View = def.View;
  const Editor = def.Editor;
  const ask = pending !== null ? steps[pending]?.ask : undefined;

  return (
    <section ref={rootRef} className={present ? 'sim-present' : ''} aria-label="Mô phỏng thuật toán">
      <div className="flex flex-wrap items-center gap-2 mb-3 no-print">
        {def.options?.map((o) => (
          <label key={o.id} className="flex items-center gap-2 text-sm">
            {o.label}
            <select
              value={opts[o.id]}
              onChange={(e) => {
                setOpts({ ...opts, [o.id]: e.target.value });
                player.first();
              }}
              className="min-h-11 px-2 rounded-md border border-line bg-paper"
            >
              {o.choices.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        ))}
        <div className="flex flex-wrap gap-2 ml-auto">
          <label className="flex items-center gap-2 text-sm min-h-11 px-3 rounded-md border border-line bg-paper cursor-pointer">
            <input type="checkbox" checked={predict} onChange={(e) => setPredict(e.target.checked)} className="size-4 accent-[var(--c-accent)]" />
            Đoán trước
          </label>
          <button type="button" onClick={() => togglePresent(!present)} className="min-h-11 px-3 rounded-md border border-line bg-paper text-sm hover:border-accent">
            {present ? 'Thoát trình chiếu' : 'Trình chiếu'}
          </button>
          {!compact && (
            <button type="button" onClick={copyLink} className="min-h-11 px-3 rounded-md border border-line bg-paper text-sm hover:border-accent">
              Sao chép liên kết
            </button>
          )}
        </div>
        {linkMsg && (
          <p className="w-full text-sm text-ok" role="status">
            {linkMsg}
          </p>
        )}
      </div>

      {!compact && !present && (
        <details open className="mb-4 border border-line rounded-lg bg-paper no-print">
          <summary className="cursor-pointer px-3 py-2 font-semibold min-h-11 flex items-center">Dữ liệu vào</summary>
          <div className="px-3 pb-3">
            <p className="text-sm text-muted whitespace-pre-line">{def.inputHelp}</p>
            <div className="flex flex-wrap gap-2 my-2">
              {def.presets.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => apply(p.text, p.options)}
                  className="min-h-11 px-3 rounded-md border border-line hover:border-accent text-sm text-left"
                >
                  <span className="block font-medium">{p.label}</span>
                  <span className="block text-xs text-muted">{KIND_LABEL[p.kind]}</span>
                </button>
              ))}
              <button type="button" onClick={() => apply(def.random())} className="min-h-11 px-3 rounded-md border border-accent text-accent text-sm font-medium">
                Sinh ngẫu nhiên
              </button>
            </div>
            <label className="block text-sm font-medium" htmlFor={`in-${def.lessonCode}`}>
              Tự nhập
            </label>
            <textarea
              id={`in-${def.lessonCode}`}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) apply(draft);
              }}
              rows={Math.min(8, Math.max(3, draft.split('\n').length + 1))}
              spellCheck={false}
              aria-invalid={!!error}
              aria-describedby={`err-${def.lessonCode}`}
              className="w-full font-mono text-sm p-2 rounded-md border border-line bg-code"
            />
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <button type="button" onClick={() => apply(draft)} className="min-h-11 px-4 rounded-md bg-accent text-accent-ink font-medium">
                Chạy với dữ liệu này
              </button>
              <span className="text-xs text-muted">hoặc Ctrl + Enter</span>
            </div>
            <div id={`err-${def.lessonCode}`} aria-live="polite">
              {error && <p className="mt-2 text-sm text-bad font-medium">{error}</p>}
              {!error && parsed.ok && parsed.warning && <p className="mt-2 text-sm text-[var(--r-so-sanh-s)]">{parsed.warning}</p>}
              {run?.truncated && <p className="mt-2 text-sm text-bad">Mô phỏng dừng ở {STEP_LIMIT} bước. Hãy giảm cỡ dữ liệu.</p>}
            </div>
          </div>
        </details>
      )}

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          {Editor && !compact && (
            <div className="flex justify-end mb-2 no-print">
              <button
                type="button"
                aria-pressed={editing}
                onClick={() => setEditing(!editing)}
                className={`min-h-11 px-3 rounded-md border text-sm ${editing ? 'bg-accent text-accent-ink border-accent' : 'border-line bg-paper hover:border-accent'}`}
              >
                {editing ? 'Xong, xem mô phỏng' : def.editorLabel ?? 'Sửa bằng hình'}
              </button>
            </div>
          )}
          <div className="sim-canvas o-li relative rounded-lg border border-line py-3 pr-3 pl-10 overflow-x-auto min-h-48">
            {editing && Editor ? (
              <Editor text={applied} input={parsed.ok ? parsed.value : null} onText={(t) => apply(t)} aux={aux} setAux={setAux} />
            ) : step && parsed.ok ? (
              <View step={step} input={parsed.value} aux={aux} />
            ) : (
              <p className="text-muted">Nhập dữ liệu hợp lệ để xem mô phỏng.</p>
            )}

            {ask && pending !== null && (
              <div className="absolute inset-0 bg-[color-mix(in_srgb,var(--c-bg)_88%,transparent)] grid place-items-center p-3" role="dialog" aria-modal="false" aria-label="Đoán bước tiếp theo">
                <div className="max-w-md w-full bg-paper border-2 border-accent rounded-lg p-4 shadow-sm">
                  <p className="font-semibold mb-3">{ask.prompt}</p>
                  <div className="flex flex-col gap-2">
                    {ask.options.map((o, i) => {
                      const state = choice === null ? '' : i === ask.answer ? 'border-[var(--c-ok)] bg-[var(--r-da-chot-f)]' : i === choice ? 'border-[var(--c-bad)] bg-[var(--r-ket-qua-f)]' : 'opacity-60';
                      return (
                        <button
                          key={i}
                          type="button"
                          disabled={choice !== null}
                          onClick={() => setChoice(i)}
                          className={`min-h-11 px-3 py-2 rounded-md border border-line text-left ${state}`}
                          autoFocus={i === 0}
                        >
                          {o}
                          {choice !== null && i === ask.answer && <span className="sr-only"> (đáp án đúng)</span>}
                        </button>
                      );
                    })}
                  </div>
                  {choice !== null && (
                    <div className="mt-3" aria-live="polite">
                      <p className={`font-semibold ${choice === ask.answer ? 'text-ok' : 'text-bad'}`}>{choice === ask.answer ? 'Đúng.' : 'Chưa đúng.'}</p>
                      <p className="text-sm mt-1">{ask.explain}</p>
                    </div>
                  )}
                  <div className="flex gap-2 mt-4">
                    <button
                      type="button"
                      onClick={() => {
                        const k = pending;
                        setAnswered((s) => new Set(s).add(k));
                        setPending(null);
                        player.go(k);
                        if (wasPlaying.current) player.toggle();
                      }}
                      className="min-h-11 px-4 rounded-md bg-accent text-accent-ink font-medium"
                    >
                      {choice === null ? 'Bỏ qua, xem bước này' : 'Xem bước này'}
                    </button>
                    <button type="button" onClick={() => setPending(null)} className="min-h-11 px-3 rounded-md border border-line">
                      Đóng
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <Legend roles={allRoles} />
          <p className="mt-3 min-h-12 text-[1.02rem] border-l-4 border-accent pl-3" aria-live="polite" aria-atomic="true">
            {step ? step.message : ''}
          </p>
          <Controls player={player} total={steps.length} />
        </div>

        <div className="min-w-0 flex flex-col gap-3">
          <div role="tablist" aria-label="Bảng bên phải" className="flex gap-1 lg:hidden">
            {(['code', 'vars'] as const).map((t) => (
              <button
                key={t}
                role="tab"
                type="button"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`min-h-11 px-4 rounded-md text-sm border ${tab === t ? 'bg-accent text-accent-ink border-accent' : 'border-line bg-paper'}`}
              >
                {t === 'code' ? 'Code' : 'Biến'}
              </button>
            ))}
          </div>
          <div className={tab === 'code' ? '' : 'hidden lg:block'}>
            <CodePanel files={def.files} activeAnchor={step?.anchor} lineNotes={def.lineNotes} maxHeight={present ? '60vh' : '24rem'} />
          </div>
          <div className={tab === 'vars' ? '' : 'hidden lg:block'}>{step && <VarsPanel step={step} prev={prev} />}</div>
        </div>
      </div>
    </section>
  );
}
