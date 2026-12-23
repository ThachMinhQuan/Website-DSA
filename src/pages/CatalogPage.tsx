import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { IOIBadge, LevelBadge } from '../components/Badges';
import { GROUPS, LEVELS, matchTopic, TOPICS, type Level } from '../data/catalog';
import { useProgress } from '../engine/progress';
import { LESSONS } from '../lessons/registry';

type Status = 'tat-ca' | 'da-soan' | 'da-hoc' | 'chua-hoc';

export function CatalogPage() {
  const [sp, setSp] = useSearchParams();
  const q = sp.get('q') ?? '';
  const group = sp.get('nhom') ?? '';
  const level = Number(sp.get('muc') ?? 0) as Level | 0;
  const status = (sp.get('trang-thai') ?? 'tat-ca') as Status;
  const progress = useProgress();

  const set = (k: string, v: string) => {
    const n = new URLSearchParams(sp);
    if (v) n.set(k, v);
    else n.delete(k);
    setSp(n, { replace: true });
  };

  const list = useMemo(
    () =>
      TOPICS.filter((t) => {
        if (group && t.group !== group) return false;
        if (level && t.level !== level) return false;
        if (!matchTopic(t, q)) return false;
        const ready = t.code in LESSONS;
        const learned = !!progress.learned[t.code];
        if (status === 'da-soan' && !ready) return false;
        if (status === 'da-hoc' && !learned) return false;
        if (status === 'chua-hoc' && learned) return false;
        return true;
      }),
    [q, group, level, status, progress],
  );

  const sel = 'min-h-11 px-2 rounded-md border border-line bg-paper';
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-[2rem] font-bold">Danh mục 176 bài</h1>

      <div className="flex flex-wrap gap-3 items-end mt-5 mb-4 no-print">
        <label className="flex flex-col text-sm gap-1 grow min-w-56">
          Tìm bài
          <input value={q} onChange={(e) => set('q', e.target.value)} placeholder="vd: quy hoach dong, dijkstra, segment tree" className="min-h-11 px-3 rounded-md border border-line bg-paper text-base" />
        </label>
        <label className="flex flex-col text-sm gap-1">
          Chuyên đề
          <select value={group} onChange={(e) => set('nhom', e.target.value)} className={sel}>
            <option value="">Tất cả</option>
            {GROUPS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.id}. {g.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col text-sm gap-1">
          Mức
          <select value={level || ''} onChange={(e) => set('muc', e.target.value)} className={sel}>
            <option value="">Tất cả</option>
            {([1, 2, 3, 4] as Level[]).map((l) => (
              <option key={l} value={l}>
                {l}. {LEVELS[l]}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col text-sm gap-1">
          Trạng thái
          <select value={status} onChange={(e) => set('trang-thai', e.target.value === 'tat-ca' ? '' : e.target.value)} className={sel}>
            <option value="tat-ca">Tất cả</option>
            <option value="da-soan">Đã soạn</option>
            <option value="da-hoc">Em đã học</option>
            <option value="chua-hoc">Em chưa học</option>
          </select>
        </label>
      </div>

      <p className="text-sm text-muted mb-2" aria-live="polite">
        {list.length} bài phù hợp.
      </p>

      {GROUPS.map((g) => {
        const items = list.filter((t) => t.group === g.id);
        if (!items.length) return null;
        return (
          <section key={g.id} className="mt-6" aria-labelledby={`g-${g.id}`}>
            <h2 id={`g-${g.id}`} className="text-[1.2rem] font-bold border-b-2 border-ink pb-1 flex gap-3">
              <span className="font-mono">{g.id}</span>
              {g.name}
            </h2>
            <ul className="divide-y divide-line">
              {items.map((t) => {
                const ready = t.code in LESSONS;
                const learned = !!progress.learned[t.code];
                const body = (
                  <>
                    <span className="font-mono font-bold">{t.code}</span>
                    <span className="min-w-0">
                      <span className={ready ? 'font-semibold' : ''}>{t.title}</span>
                      <span className="block text-sm text-muted">{t.show}</span>
                    </span>
                    <span className="flex flex-wrap gap-1.5 items-center sm:justify-end">
                      <LevelBadge level={t.level} short />
                      <IOIBadge topic={t} />
                      {learned && <span className="text-xs font-medium text-ok">✓ Đã học</span>}
                      {!ready && <span className="text-xs text-muted border border-line rounded-full px-2 py-0.5">Đang soạn</span>}
                    </span>
                  </>
                );
                const cls = 'grid grid-cols-[3.2rem_1fr] sm:grid-cols-[3.5rem_1fr_auto] gap-x-3 gap-y-1 py-2.5 px-1 items-baseline';
                return (
                  <li key={t.code}>
                    {ready ? (
                      <Link to={`/bai/${t.code.toLowerCase()}`} className={`${cls} rounded-md hover:bg-accent-soft`}>
                        {body}
                      </Link>
                    ) : (
                      <div className={`${cls} text-ink/80`}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
