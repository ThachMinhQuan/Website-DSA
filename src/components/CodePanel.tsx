import { useEffect, useMemo, useRef, useState } from 'react';
import { parseCode, plainText, visibleLines } from '../engine/anchors';
import { getItem, setItem } from '../engine/storage';
import { highlightLine, type Lang } from './highlight';

export interface CodeFile {
  id: string;
  label: string;
  lang: Lang;
  src: string;
}

interface Props {
  files: CodeFile[];
  activeAnchor?: string;
  lineNotes?: Record<string, string>;
  maxHeight?: string;
  title?: string;
}

const LANG_KEY = 'ctq-lang';

export function CopyButton({ text, label = 'Sao chép' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="min-h-9 px-3 rounded-md border border-line bg-paper text-sm hover:border-accent"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        setDone(true);
        window.setTimeout(() => setDone(false), 1600);
      }}
    >
      {done ? 'Đã chép' : label}
    </button>
  );
}

/** Khung code nhiều tab: dòng sáng theo neo, bấm dòng để xem giải thích, công tắc đọc tệp, nút sao chép. */
export function CodePanel({ files, activeAnchor, lineNotes = {}, maxHeight = '26rem', title }: Props) {
  const [tab, setTab] = useState(() => {
    const saved = getItem(LANG_KEY);
    return files.find((f) => f.id === saved)?.id ?? files[0].id;
  });
  const [fileIO, setFileIO] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const file = files.find((f) => f.id === tab) ?? files[0];
  const lines = useMemo(() => visibleLines(parseCode(file.src), fileIO), [file.src, fileIO]);
  const html = useMemo(() => lines.map((l) => highlightLine(l.text, file.lang)), [lines, file.lang]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || !activeAnchor) return;
    const el = box.querySelector<HTMLElement>('.is-active');
    if (!el) return;
    const top = el.offsetTop;
    if (top < box.scrollTop + 24 || top > box.scrollTop + box.clientHeight - 48) {
      box.scrollTop = Math.max(0, top - box.clientHeight / 3);
    }
  }, [activeAnchor, tab, fileIO]);

  const pickedNotes = picked !== null ? lines[picked]?.anchors.map((a) => lineNotes[a]).filter(Boolean) : [];

  return (
    <div className="border border-line rounded-lg bg-code overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 px-2 py-2 border-b border-line bg-paper">
        {title && <span className="text-sm font-semibold mr-1">{title}</span>}
        <div role="tablist" aria-label="Ngôn ngữ" className="flex gap-1">
          {files.map((f) => (
            <button
              key={f.id}
              role="tab"
              type="button"
              aria-selected={f.id === tab}
              onClick={() => {
                setTab(f.id);
                setPicked(null);
                if (f.id === 'cpp' || f.id === 'py') setItem(LANG_KEY, f.id);
              }}
              className={`min-h-9 px-3 rounded-md text-sm ${f.id === tab ? 'bg-accent text-accent-ink' : 'hover:bg-accent-soft'}`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm ml-auto cursor-pointer min-h-9">
          <input type="checkbox" checked={fileIO} onChange={(e) => setFileIO(e.target.checked)} className="size-4 accent-[var(--c-accent)]" />
          Đọc/ghi tệp .INP/.OUT
        </label>
        <CopyButton text={plainText(lines)} />
      </div>
      <div ref={boxRef} className="code-view overflow-auto py-2 relative" style={{ maxHeight }} tabIndex={0} aria-label={`Code ${file.label}`}>
        {lines.map((l, i) => {
          const active = !!activeAnchor && l.anchors.includes(activeAnchor);
          const hasNote = l.anchors.some((a) => lineNotes[a]);
          return (
            <div
              key={i}
              className={`code-line ${active ? 'is-active' : ''} ${picked === i ? 'is-picked' : ''}`}
              onClick={() => setPicked(hasNote ? (picked === i ? null : i) : null)}
              aria-current={active ? 'step' : undefined}
              style={{ cursor: hasNote ? 'pointer' : 'default' }}
            >
              <span className="code-ln">
                {hasNote && <span aria-hidden className="text-accent mr-1">•</span>}
                {i + 1}
              </span>
              <span className="code-tx" dangerouslySetInnerHTML={{ __html: html[i] || ' ' }} />
            </div>
          );
        })}
      </div>
      <div className="border-t border-line bg-paper px-3 py-2 text-sm min-h-10" aria-live="polite">
        {picked !== null && pickedNotes && pickedNotes.length > 0 ? (
          <p>
            <span className="font-semibold">Dòng {picked + 1}: </span>
            {pickedNotes.join(' ')}
          </p>
        ) : (
          <p className="text-muted">Bấm vào dòng có dấu • ở lề để xem giải thích dòng đó.</p>
        )}
      </div>
    </div>
  );
}
