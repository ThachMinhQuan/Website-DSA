import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { IOIBadge, LevelBadge } from '../components/Badges';
import { LessonCtx, M, SECTIONS } from '../components/lesson/Blocks';
import { GROUPS, TOPIC_BY_CODE } from '../data/catalog';
import { setLearned, useProgress } from '../engine/progress';
import { LESSONS } from '../lessons/registry';
import { useLesson } from '../lessons/useLesson';

/** Tách `\text{...}` ra thành chữ thường để dòng dài tự xuống hàng trên màn hình hẹp. */
function MathText({ src }: { src: string }) {
  const parts = src.split(/\\text\{([^}]*)\}/);
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <span key={i}>{p}</span> : p.trim() ? <M key={i}>{p}</M> : null))}
    </>
  );
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}

export function LessonPage() {
  const code = (useParams().code ?? '').toUpperCase();
  const topic = TOPIC_BY_CODE.get(code);
  const def = useLesson(code);
  const progress = useProgress();

  useEffect(() => {
    if (topic) document.title = `${topic.code}. ${topic.title} | Data Structures & Algorithms`;
    return () => {
      document.title = 'Data Structures & Algorithms';
    };
  }, [topic]);

  if (!topic) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Không có bài mã {code}</h1>
        <p className="mt-2">
          Mã bài gồm một chữ cái và một số, ví dụ B6 hoặc G11. Xem toàn bộ mã trong{' '}
          <Link to="/danh-muc" className="text-accent underline">
            Danh mục
          </Link>
          .
        </p>
      </div>
    );
  }
  if (def === undefined) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">
          {topic.code}. {topic.title}
        </h1>
        <p className="mt-2">Bài này đang soạn. Mô phỏng sẽ cho thấy: {topic.show.toLowerCase()}.</p>
        <p className="mt-2">
          <Link to="/danh-muc?trang-thai=da-soan" className="text-accent underline">
            Xem các bài đã soạn
          </Link>
        </p>
      </div>
    );
  }

  const group = GROUPS.find((g) => g.id === topic.group)!;
  const learned = !!progress.learned[code];
  const Content = def?.Content;

  return (
    <LessonCtx.Provider value={{ code }}>
      <div className="max-w-7xl mx-auto px-4 xl:grid xl:grid-cols-[minmax(0,1fr)_14rem] xl:gap-10">
        <article className="min-w-0">
          <nav aria-label="Vị trí" className="text-sm text-muted pt-6">
            <Link to="/danh-muc" className="hover:text-accent underline-offset-4 hover:underline">
              Danh mục
            </Link>
            {' / '}
            <Link to={`/danh-muc?nhom=${group.id}`} className="hover:text-accent underline-offset-4 hover:underline">
              {group.id}. {group.name}
            </Link>
          </nav>
          <h1 className="text-[1.9rem] sm:text-[2.3rem] leading-[1.15] font-bold mt-2 mb-2">
            <span className="font-mono text-accent mr-3">{code}</span>
            {topic.title}
          </h1>

          <section id="thong-tin" aria-labelledby="h-thong-tin" className="scroll-mt-20 py-6">
            <h2 id="h-thong-tin" className="text-[1.5rem] font-bold mb-4 flex items-baseline gap-3">
              <span className="font-mono text-accent text-base w-7">1</span>
              {SECTIONS[0].title}
            </h2>
            <div className="md:pl-10">
              <dl className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[11rem_minmax(0,1fr)] gap-x-4 gap-y-1 sm:gap-y-2 max-w-3xl">
                <dt className="text-muted">Mức</dt>
                <dd className="flex flex-wrap gap-2 mb-2 sm:mb-0">
                  <LevelBadge level={topic.level} />
                  <IOIBadge topic={topic} />
                </dd>
                <dt className="text-muted">Thời gian</dt>
                <dd className="mb-2 sm:mb-0">{def ? <MathText src={def.meta.time} /> : '…'}</dd>
                <dt className="text-muted">Bộ nhớ</dt>
                <dd className="mb-2 sm:mb-0">{def ? <MathText src={def.meta.space} /> : '…'}</dd>
                <dt className="text-muted">Nên học trước</dt>
                <dd className="flex flex-wrap gap-x-3 mb-2 sm:mb-0">
                  {(def?.meta.prereq ?? []).map((p) => {
                    const t = TOPIC_BY_CODE.get(p);
                    return p in LESSONS ? (
                      <Link key={p} to={`/bai/${p.toLowerCase()}`} className="text-accent underline underline-offset-4">
                        {p}. {t?.title}
                      </Link>
                    ) : (
                      <span key={p}>
                        {p}. {t?.title} <span className="text-muted text-sm">(đang soạn)</span>
                      </span>
                    );
                  })}
                </dd>
                <dt className="text-muted">Mô phỏng cho thấy</dt>
                <dd>{topic.show}</dd>
              </dl>
              <button
                type="button"
                onClick={() => setLearned(code, !learned)}
                aria-pressed={learned}
                className={`mt-4 min-h-11 px-4 rounded-md border font-medium ${learned ? 'border-[var(--c-ok)] text-ok' : 'border-accent text-accent'}`}
              >
                {learned ? '✓ Đã học xong bài này' : 'Đánh dấu đã học'}
              </button>
            </div>
          </section>

          {Content ? <Content /> : <p className="py-10 text-muted">Đang tải bài…</p>}
        </article>

        <aside className="hidden xl:block no-print">
          <nav aria-label="Mục lục bài" className="sticky top-4 pt-24 text-sm">
            <p className="font-semibold mb-2">Trong bài này</p>
            <ol className="flex flex-col">
              {SECTIONS.map((s, i) => (
                <li key={s.id}>
                  <button type="button" onClick={() => scrollToId(s.id)} className="text-left w-full py-1 hover:text-accent flex gap-2">
                    <span className="font-mono text-muted w-5 text-right">{i + 1}</span>
                    {s.title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
      </div>
    </LessonCtx.Provider>
  );
}
