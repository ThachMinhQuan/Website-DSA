import { lazy, Suspense, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { IOIBadge, LevelBadge } from '../components/Badges';
import { AUTHOR } from '../data/author';
import { GROUPS, LEVELS, TOPICS, TOPIC_BY_CODE, type Level } from '../data/catalog';
import { LESSONS } from '../lessons/registry';

const Placeholder = () => <div className="o-li rounded-lg border border-line min-h-72 grid place-items-center text-muted">Đang tải mô phỏng…</div>;

// Chỉ tải trình mô phỏng và định nghĩa mô phỏng của B6, không tải lời giảng của bài.
const LiveDemoInner = lazy(async () => {
  const [{ Simulator }, { sim }] = await Promise.all([import('../components/Simulator'), import('../lessons/b6-tim-kiem-nhi-phan/sim.tsx')]);
  return { default: () => <Simulator def={sim} compact /> };
});

function LiveDemo() {
  return (
    <Suspense fallback={<Placeholder />}>
      <LiveDemoInner />
    </Suspense>
  );
}

export function HomePage() {
  const [q, setQ] = useState('');
  const nav = useNavigate();
  const ready = Object.keys(LESSONS);
  return (
    <div className="max-w-7xl mx-auto px-4">
      <section className="pt-8 pb-6 grid gap-6 lg:grid-cols-[1fr_auto] items-end">
        <div className="max-w-3xl">
          <h1 className="text-[2.1rem] sm:text-[2.6rem] leading-[1.12] font-bold tracking-[-0.01em]">Xem thuật toán chạy trên dữ liệu của chính em</h1>
          <p className="mt-3 text-[1.08rem] text-muted max-w-[62ch]">
            Mỗi bước sáng đúng dòng code C++ và Python đang chạy, kèm bảng biến và một câu giải thích. Dưới đây là tìm kiếm nhị phân: bấm chạy, hoặc dùng phím cách và hai phím mũi tên.
          </p>
        </div>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            nav(`/danh-muc?q=${encodeURIComponent(q)}`);
          }}
          className="flex gap-2 w-full lg:w-96"
        >
          <label htmlFor="tim-nhanh" className="sr-only">
            Tìm bài
          </label>
          <input
            id="tim-nhanh"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm bài: dijkstra, cai tui, segment tree…"
            className="grow min-h-11 px-3 rounded-md border border-line bg-paper"
          />
          <button type="submit" className="min-h-11 px-4 rounded-md bg-accent text-accent-ink font-medium">
            Tìm
          </button>
        </form>
      </section>

      <section aria-label="Mô phỏng tìm kiếm nhị phân" className="pb-4">
        <LiveDemo />
        <p className="mt-3 text-sm">
          <Link to="/bai/b6" className="text-accent underline underline-offset-4">
            Mở bài đầy đủ B6
          </Link>{' '}
          để tự nhập dãy số, đổi sang cận trên hoặc tìm tuần tự, và làm bài tự kiểm tra.
        </p>
      </section>

      <section className="py-8 border-t border-line mt-6" aria-labelledby="h-da-soan">
        <h2 id="h-da-soan" className="text-[1.5rem] font-bold mb-1">
          Năm bài mẫu đã soạn
        </h2>
        <p className="text-muted mb-4 max-w-[70ch]">Mỗi bài đại diện cho một kiểu hình vẽ: mảng, cây đệ quy, bảng hai chiều, cây và đồ thị. Các bài khác đang soạn theo cùng khuôn.</p>
        <ul className="divide-y divide-line border-y border-line">
          {ready.map((code) => {
            const t = TOPIC_BY_CODE.get(code)!;
            return (
              <li key={code}>
                <Link to={`/bai/${code.toLowerCase()}`} className="grid sm:grid-cols-[4rem_1fr_auto] gap-x-4 gap-y-1 py-3 px-1 hover:bg-accent-soft rounded-md items-baseline">
                  <span className="font-mono font-bold text-accent">{code}</span>
                  <span>
                    <span className="font-semibold">{t.title}</span>
                    <span className="block text-sm text-muted">{t.show}</span>
                  </span>
                  <span className="flex items-center gap-2 text-sm">
                    <LevelBadge level={t.level} short />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="py-8 border-t border-line grid gap-10 lg:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="text-[1.5rem] font-bold mb-3">Theo chuyên đề</h2>
          <ul className="grid sm:grid-cols-2 gap-x-6">
            {GROUPS.map((g) => {
              const all = TOPICS.filter((t) => t.group === g.id);
              const done = all.filter((t) => t.code in LESSONS).length;
              return (
                <li key={g.id} className="border-b border-line">
                  <Link to={`/danh-muc?nhom=${g.id}`} className="flex items-baseline gap-3 py-2.5 hover:text-accent min-h-11">
                    <span className="font-mono font-bold w-5">{g.id}</span>
                    <span className="grow">{g.name}</span>
                    <span className="text-sm text-muted tabular-nums whitespace-nowrap">
                      {done > 0 ? `${done}/` : ''}
                      {all.length} bài
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h2 className="text-[1.5rem] font-bold mb-3">Theo mức</h2>
          <ol className="flex flex-col">
            {([1, 2, 3, 4] as Level[]).map((lv) => (
              <li key={lv} className="border-b border-line">
                <Link to={`/danh-muc?muc=${lv}`} className="flex items-center gap-3 py-2.5 hover:text-accent min-h-11">
                  <LevelBadge level={lv} short />
                  <span className="grow">{LEVELS[lv]}</span>
                  <span className="text-sm text-muted tabular-nums">{TOPICS.filter((t) => t.level === lv).length} bài</span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="text-sm text-muted mt-3">
            Nhãn <IOIBadge topic={{ ...TOPICS[0], outsideIOI: true }} /> đánh dấu phần nằm ngoài đề cương IOI bản nháp 2025.
          </p>
        </div>
      </section>

      <section className="py-8 border-t border-line" aria-labelledby="h-tac-gia">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <img src={AUTHOR.photo} alt={`Ảnh chân dung thầy ${AUTHOR.name}`} width={168} height={168} className="rounded-lg border border-line w-36 h-36 sm:w-42 sm:h-42 object-cover" />
          <div className="max-w-[62ch]">
            <h2 id="h-tac-gia" className="text-[1.5rem] font-bold">
              Người biên soạn
            </h2>
            <p className="text-lg font-semibold mt-1">Thầy {AUTHOR.name}</p>
            <p className="text-muted">{AUTHOR.role}</p>
            <p className="mt-3">
              Bộ bài được soạn cho học sinh chuyên Tin và đội tuyển học sinh giỏi, từ mức nền tảng đến mức đội tuyển quốc tế. Mỗi mô phỏng chạy thật trên dữ liệu em nhập, nên em có thể thử
              chính bộ dữ liệu đang làm mình bối rối.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
