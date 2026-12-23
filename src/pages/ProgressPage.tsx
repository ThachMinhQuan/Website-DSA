import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TOPICS, TOPIC_BY_CODE } from '../data/catalog';
import { exportProgress, normalize, replaceProgress, useProgress } from '../engine/progress';
import { storageAvailable } from '../engine/storage';
import { LESSONS } from '../lessons/registry';

export function ProgressPage() {
  const p = useProgress();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const learned = Object.keys(p.learned).filter((c) => TOPIC_BY_CODE.has(c));
  const quizzes = Object.entries(p.quiz).filter(([c]) => TOPIC_BY_CODE.has(c));

  const download = () => {
    const blob = new Blob([exportProgress()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `tien-do-chuyen-tin-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMsg('Đã xuất tệp tiến độ.');
  };

  const upload = async (f: File) => {
    try {
      const data = normalize(JSON.parse(await f.text()));
      replaceProgress(data);
      setMsg(`Đã nhập tiến độ: ${Object.keys(data.learned).length} bài đã học, ${Object.keys(data.quiz).length} điểm tự kiểm tra.`);
    } catch {
      setMsg('Không đọc được tệp. Hãy chọn đúng tệp .json đã xuất từ trang này.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-[2rem] font-bold">Tiến độ của em</h1>
      {!storageAvailable() && (
        <p className="mt-2 border-l-4 border-[var(--r-ket-qua-s)] pl-3">
          Trình duyệt đang chặn lưu trữ cục bộ. Tiến độ chỉ giữ đến khi đóng thẻ này; hãy xuất tệp JSON để giữ lại.
        </p>
      )}
      <p className="mt-2 text-muted">
        Tiến độ lưu ngay trên trình duyệt này, không gửi đi đâu. Muốn chuyển sang máy khác thì xuất tệp rồi nhập ở máy kia.
      </p>

      <div className="flex flex-wrap gap-2 mt-4">
        <button type="button" onClick={download} className="min-h-11 px-4 rounded-md bg-accent text-accent-ink font-medium">
          Xuất tệp JSON
        </button>
        <button type="button" onClick={() => fileRef.current?.click()} className="min-h-11 px-4 rounded-md border border-line bg-paper">
          Nhập tệp JSON
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) upload(f);
            e.target.value = '';
          }}
        />
      </div>
      <p className="mt-2 text-sm" role="status">
        {msg}
      </p>

      <section className="mt-8">
        <h2 className="text-[1.3rem] font-bold mb-2">
          Đã học {learned.length}/{TOPICS.length} bài
        </h2>
        <div className="h-3 rounded-full bg-[var(--c-grid)] overflow-hidden border border-line" role="progressbar" aria-valuemin={0} aria-valuemax={TOPICS.length} aria-valuenow={learned.length}>
          <div className="h-full bg-accent" style={{ width: `${(learned.length / TOPICS.length) * 100}%` }} />
        </div>
        {learned.length === 0 ? (
          <p className="mt-3">
            Chưa có bài nào. Mở một bài trong{' '}
            <Link to="/danh-muc?trang-thai=da-soan" className="text-accent underline">
              các bài đã soạn
            </Link>{' '}
            rồi bấm "Đánh dấu đã học" ở mục Thông tin nhanh.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {learned.sort().map((c) => (
              <li key={c} className="py-2 flex gap-3">
                <span className="font-mono font-bold w-10">{c}</span>
                {c in LESSONS ? (
                  <Link to={`/bai/${c.toLowerCase()}`} className="hover:text-accent">
                    {TOPIC_BY_CODE.get(c)!.title}
                  </Link>
                ) : (
                  <span>{TOPIC_BY_CODE.get(c)!.title}</span>
                )}
                <span className="ml-auto text-sm text-muted">{new Date(p.learned[c]).toLocaleDateString('vi-VN')}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-[1.3rem] font-bold mb-2">Điểm tự kiểm tra</h2>
        {quizzes.length === 0 ? (
          <p>Chưa làm bài tự kiểm tra nào. Mỗi bài học có 4 câu ở mục cuối.</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-line">
                <th className="py-1.5">Bài</th>
                <th className="py-1.5">Điểm cao nhất</th>
                <th className="py-1.5">Ngày</th>
              </tr>
            </thead>
            <tbody>
              {quizzes.map(([c, s]) => (
                <tr key={c} className="border-b border-line">
                  <td className="py-1.5">
                    <span className="font-mono font-bold mr-2">{c}</span>
                    {TOPIC_BY_CODE.get(c)!.title}
                  </td>
                  <td className="py-1.5 font-mono">
                    {s.score}/{s.total}
                  </td>
                  <td className="py-1.5 text-sm text-muted">{s.at ? new Date(s.at).toLocaleDateString('vi-VN') : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
