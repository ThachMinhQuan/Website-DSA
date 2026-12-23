import type { Level, Topic } from '../data/catalog';
import { LEVELS } from '../data/catalog';

const LEVEL_STYLE: Record<Level, string> = {
  1: 'border-[var(--r-da-chot-s)] text-[var(--r-da-chot-s)]',
  2: 'border-[var(--r-dang-xet-s)] text-[var(--r-dang-xet-s)]',
  3: 'border-[var(--r-so-sanh-s)] text-[var(--r-so-sanh-s)]',
  4: 'border-[var(--r-ket-qua-s)] text-[var(--r-ket-qua-s)]',
};

/** Mức hiển thị bằng số chấm đặc (1 đến 4) kèm tên mức: không chỉ dựa vào màu. */
export function LevelBadge({ level, short = false }: { level: Level; short?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium border rounded-full px-2 py-0.5 whitespace-nowrap ${LEVEL_STYLE[level]}`} title={`Mức ${level}: ${LEVELS[level]}`}>
      <span aria-hidden className="tracking-[-0.1em]">
        {'●'.repeat(level)}
        {'○'.repeat(4 - level)}
      </span>
      {short ? `Mức ${level}` : `Mức ${level}: ${LEVELS[level]}`}
    </span>
  );
}

export function IOIBadge({ topic }: { topic: Topic }) {
  if (!topic.outsideIOI) return null;
  const part = topic.outsideIOI === true ? '' : `: ${topic.outsideIOI}`;
  return (
    <span className="text-xs border border-dashed border-muted text-muted rounded-full px-2 py-0.5 whitespace-nowrap" title="Nội dung nằm ngoài đề cương IOI (bản nháp 2025)">
      Ngoài IOI{part}
    </span>
  );
}
