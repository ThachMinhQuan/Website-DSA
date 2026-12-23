import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';

const SCRIPT = `:: chay.bat (Windows) — đối chiếu tới khi gặp sai
@echo off
for /l %%i in (1,1,1000) do (
    gen.exe %%i > test.inp
    main.exe < test.inp > main.out
    trau.exe < test.inp > trau.out
    fc /w main.out trau.out > nul || (echo Sai o seed %%i & type test.inp & exit /b)
)
echo Khop ca 1000 test`;

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Tìm lỗi" file={meta.problemFile}>
          <p>
            Bài gốc: cho dãy số nguyên, tìm tổng lớn nhất của một đoạn con <b>khác rỗng</b>. Bạn An nộp lời giải "nhanh": <code>best = cur = 0</code>, với mỗi v thì <code>cur = max(cur + v, 0)</code>,{' '}
            <code>best = max(best, cur)</code>, in best. Hãy viết chương trình tìm bộ test làm lời giải này sai.
          </p>
          <p>
            Dùng bộ sinh số giả ngẫu nhiên: trạng thái x ban đầu bằng seed; mỗi lần cần một số trong [u, v], gán x = (1103515245·x + 12345) mod 2<sup>31</sup> rồi lấy u + x mod (v − u + 1). Lần lượt với t = 1, 2, …, R:
            sinh n trong [1, nmax], rồi sinh n phần tử trong [lo, hi]. Tính đáp án đúng và kết quả của An. Gặp lượt đầu tiên hai kết quả khác nhau thì in: t; n; dãy; đáp án đúng và kết quả của An. Nếu cả R lượt đều khớp,
            in <code>KHONG</code>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> một dòng seed R nmax lo hi. <b>Ràng buộc:</b> 0 ≤ seed &lt; 2<sup>31</sup>; 1 ≤ R ≤ 1000; 1 ≤ nmax ≤ 30; −1000 ≤ lo ≤ hi ≤ 1000.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>Ba chương trình:</b> lời giải chính (nghi có lỗi), trâu (chậm nhưng hiển nhiên đúng) và bộ sinh test. Chạy cả hai lời giải trên từng test sinh ra, so kết quả. Khác nhau là đã bắt được lỗi, kèm luôn
              bộ test để dò.
            </li>
            <li>
              <b>Test nhỏ, nhiều:</b> hàng nghìn test với n ≤ 5–10 thường tìm ra lỗi nhanh hơn vài test lớn. Bộ test nhỏ lại dễ chạy tay.
            </li>
            <li>
              <b>Seed cố định:</b> cùng seed thì cùng dãy test. Ghi lại seed làm sai để sửa xong chạy lại đúng test đó.
            </li>
          </ul>
          <p>Bài này gói cả ba vào một chương trình. Trong phòng thi, thường tách thành ba tệp và một kịch bản chạy vòng lặp:</p>
          <pre className="overflow-x-auto rounded border p-3 text-xs">{SCRIPT}</pre>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['so-sanh']} cols={['lượt', 'trâu', 'nhanh']} caption="Ví dụ 1: kết quả hai lời giải qua từng lượt" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Trâu đúng theo định nghĩa:</b> nó xét đúng mọi đoạn [i, j] với i ≤ j, nên không thể bỏ sót. Chính vì đơn giản như vậy mà ta tin nó hơn lời giải chính.
          </p>
          <p>
            <b>Lỗi của An:</b> best không bao giờ nhỏ hơn 0, nên khi mọi phần tử âm An in 0, ứng với đoạn rỗng (đề cấm). Khi có ít nhất một số không âm, đáp án đúng ≥ 0 và Kadane cho kết quả đúng, nên mọi test như vậy
            đều khớp. Bộ test làm sai phải toàn số âm: với n lớn và lo, hi trái dấu, xác suất này rất nhỏ.
          </p>
          <p>
            <b>Đối chiếu không chứng minh tính đúng:</b> nó chỉ tìm được lỗi nằm trong vùng mà bộ sinh với tới. Thiết kế bộ sinh cũng quan trọng như viết trâu.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi lượt: sinh O(n), trâu O(n²), nhanh O(n). Tổng O(R·n²) ≤ 1000·900 phép tính. Trong thực tế, trâu thường là O(2^n) hay O(n!) nên chỉ chạy được với n rất nhỏ: đó là lý do test nhỏ.</p>
          <Timing />
        </div>
      </Sec>

      <Sec id="cai-dat">
        <CodePanel
          files={[
            { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
            { id: 'py', label: 'Python', lang: 'python', src: py },
          ]}
          lineNotes={lineNotes}
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Trong C++, nên dùng <code>mt19937 rng(seed)</code> cho bộ sinh thật; ở bài này dùng công thức cố định để mọi ngôn ngữ cho cùng dãy test. Đừng dùng <code>rand()</code> không seed: mỗi lần chạy có thể khác nhau, hoặc
            giống hệt nhau, tuỳ trình biên dịch.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Trâu dùng chung ý tưởng với lời giải chính"
          why={<p>Nếu trâu cũng là Kadane (dù viết lại), nó có thể mắc đúng lỗi khởi tạo. Hai bên khớp nhau mà vẫn cùng sai.</p>}
          wrong={'long long trau(a) { /* Kadane viết lại */ }'}
          right={'long long trau(a) { /* xét mọi đoạn [i, j] theo định nghĩa */ }'}
        />
        <Mistake
          title="2. Bộ sinh không tạo được trường hợp gây lỗi"
          why={<p>Giá trị chỉ từ 0 trở lên, hoặc n luôn lớn: không bao giờ có dãy toàn âm, chạy mãi cũng không thấy lỗi.</p>}
          wrong={'n = rand(1000, 2000); a[i] = rand(0, 100);'}
          right={'n = rand(1, 6); a[i] = rand(-10, 10);  // nhỏ, có âm, có trùng'}
        />
        <Mistake
          title="3. So kết quả bằng cách so từng ký tự"
          why={<p>Khoảng trắng thừa cuối dòng hoặc khác dấu xuống dòng làm báo sai giả. Hãy so theo từ (fc /w, diff -w) hoặc đọc số ra rồi so.</p>}
          wrong={'fc main.out trau.out'}
          right={'fc /w main.out trau.out'}
        />
        <Mistake
          title="4. Không in bộ test khi gặp sai"
          why={<p>Biết là sai nhưng không biết test nào thì không sửa được. Luôn in hoặc giữ lại tệp test và seed.</p>}
          wrong={'if (A != B) { cout << "SAI"; return 0; }'}
          right={'if (A != B) { /* in seed, n, dãy, A, B */ }'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đã có lời giải nhưng không chắc đúng, nhất là bài tham lam hoặc có nhiều trường hợp biên.</li>
            <li>Nộp bị WA mà không biết test nào: viết trâu và bộ sinh ngay thay vì nhìn code mãi.</li>
            <li>Còn thời gian cuối giờ: đối chiếu các bài đã làm là cách tăng điểm chắc chắn nhất.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tham lam đổi tiền',
              level: 'dễ',
              statement: <p>Lời giải tham lam "luôn lấy tờ lớn nhất" cho bài đổi tiền ít tờ nhất với mệnh giá tuỳ ý. Viết trâu QHĐ và bộ sinh để tìm phản ví dụ.</p>,
              hints: [<>Sinh 2–3 mệnh giá nhỏ, có mệnh giá 1, số tiền ≤ 30.</>],
              solution: <p>Ví dụ mệnh giá 1, 3, 4 và số tiền 6: tham lam 4 + 1 + 1 (3 tờ), tối ưu 3 + 3 (2 tờ). Bộ sinh nhỏ tìm ra ngay.</p>,
            },
            {
              title: 'Rút gọn test',
              level: 'trung bình',
              statement: <p>Đã có một test 50 phần tử làm sai. Viết chương trình thử bỏ từng phần tử, nếu vẫn sai thì bỏ hẳn, lặp tới khi không bỏ được nữa.</p>,
              hints: [<>Mỗi lần bỏ, chạy cả trâu và lời giải chính.</>],
              solution: <p>Đây là ý tưởng thu nhỏ test (delta debugging). Kết quả thường còn 1–3 phần tử, đủ để thấy ngay lỗi.</p>,
            },
            {
              title: 'Đối chiếu có kiểm tra',
              level: 'khó',
              statement: <p>Bài có nhiều đáp án đúng (in một đường đi ngắn nhất bất kỳ). Viết chương trình kiểm tra đáp án thay vì so chuỗi.</p>,
              hints: [<>Kiểm tra: đường đi hợp lệ, độ dài bằng độ dài trâu tìm được.</>],
              solution: <p>Bộ kiểm tra (checker) đọc input, output của lời giải và đáp án trâu, kiểm tra tính hợp lệ và giá trị tối ưu. Máy chấm thật cũng làm vậy.</p>,
            },
          ]}
        />
      </Sec>

      <Sec id="tu-kiem-tra">
        <Quiz questions={quiz} />
      </Sec>
    </>
  );
}

const lesson: LessonDef = { meta, sim, quiz, Content };
export default lesson;
