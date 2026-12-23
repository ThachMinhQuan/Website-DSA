import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, M, MB, Mistake, Practice, Problem, Quiz, Sec, Snapshot, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Đếm số nguyên tố" file={meta.problemFile}>
          <p>
            Cho số <M>{'n'}</M> và <M>{'q'}</M> truy vấn. Mỗi truy vấn cho một số <M>{'x'}</M> (<M>{'1 \\le x \\le n'}</M>), hỏi có bao nhiêu số nguyên tố không vượt quá <M>{'x'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 gồm <M>{'n, q'}</M>; dòng 2 gồm <M>{'q'}</M> số <M>{'x'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng, mỗi dòng một số.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 5 \\cdot 10^6'}</M>; <M>{'1 \\le q \\le 10^5'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p>Ví dụ 1: các số nguyên tố ≤ 10 là 2, 3, 5, 7; đến 30 có thêm 11, 13, 17, 19, 23, 29.</p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Dùng hàm thử chia của bài A3 cho từng số từ 2 đến <M>{'n'}</M> tốn khoảng <M>{'n \\sqrt n / 2'}</M> phép chia: với <M>{'n = 5 \\cdot 10^6'}</M> là hơn <M>{'5 \\cdot 10^9'}</M>.
            Quá chậm.
          </p>
          <p>
            Đổi góc nhìn: thay vì hỏi "số này có ước không", ta đi từ các số nguyên tố và <b>gạch bỏ bội của chúng</b>. Viết các số từ 2 đến <M>{'n'}</M>. Số nhỏ nhất chưa bị gạch là 2:
            nó nguyên tố, gạch mọi bội của 2. Số nhỏ nhất còn lại là 3: nguyên tố, gạch mọi bội của 3. Cứ thế. Một số còn sống sót khi đến lượt mình nghĩa là không chia hết cho số
            nguyên tố nào nhỏ hơn: nó là số nguyên tố.
          </p>
          <p>Hai cải tiến làm sàng nhanh hẳn:</p>
          <ul>
            <li>
              Chỉ cần xét <M>{'i \\le \\sqrt n'}</M>: hợp số <M>{'\\le n'}</M> luôn có ước nguyên tố <M>{'\\le \\sqrt n'}</M> (bổ đề của bài A3), nên đã bị gạch trước đó.
            </li>
            <li>
              Gạch bội của <M>{'i'}</M> bắt đầu từ <M>{'i^2'}</M>: các bội nhỏ hơn có dạng <M>{'i \\cdot k'}</M> với <M>{'k < i'}</M>, đã bị gạch khi xét ước nguyên tố của{' '}
              <M>{'k'}</M>.
            </li>
          </ul>
          <p>
            Sàng xong, tạo mảng cộng dồn <code>cnt[x]</code> là số số nguyên tố <M>{'\\le x'}</M>. Mỗi truy vấn trả lời ngay bằng một lần đọc mảng.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Lưới số xếp 10 số một hàng. Số bị gạch có viền chấm và chữ mờ. Khi xét đến số nguyên tố <M>{'i'}</M>, mọi số chưa bị gạch nhỏ hơn <M>{'i^2'}</M> chuyển sang viền đôi: chúng đã
          chắc chắn nguyên tố. Bật "Đoán trước" để tự đoán điểm bắt đầu gạch.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <div className="prose-ctq">
          <p>Sàng đến n = 30:</p>
          <ul>
            <li>i = 2: gạch 4, 6, 8, …, 30 (14 số).</li>
            <li>i = 3: gạch 9, 12, 15, …, 30. Các số 12, 18, 24, 30 đã bị gạch, gạch lại.</li>
            <li>i = 4: đã bị gạch, bỏ qua.</li>
            <li>i = 5: gạch 25 và 30.</li>
            <li>i = 6: 36 &gt; 30, dừng. Còn lại 2, 3, 5, 7, 11, 13, 17, 19, 23, 29: mười số.</li>
          </ul>
        </div>
        <Snapshot def={sim} input="30" at={-1} caption="Trạng thái cuối cùng với n = 30 (sinh từ mô phỏng)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>Cần chứng minh hai điều: số nguyên tố không bao giờ bị gạch, và mọi hợp số đều bị gạch.</p>
          <ul>
            <li>
              Ta chỉ gạch <M>{'j = i \\cdot k'}</M> với <M>{'k \\ge i \\ge 2'}</M>, tức <M>{'j'}</M> có ước <M>{'i'}</M> với <M>{'1 < i < j'}</M>: <M>{'j'}</M> là hợp số.
            </li>
            <li>
              Hợp số <M>{'m \\le n'}</M> có ước nguyên tố nhỏ nhất <M>{'p'}</M>, và <M>{'p \\le \\sqrt m \\le \\sqrt n'}</M>. Khi vòng ngoài đến <M>{'i = p'}</M>, <M>{'p'}</M> chưa bị gạch
              (vì nguyên tố), nên vòng trong gạch các bội <M>{'p^2, p^2 + p, \\dots'}</M>. Vì <M>{'m = p \\cdot (m/p)'}</M> với <M>{'m/p \\ge p'}</M>, nên <M>{'m \\ge p^2'}</M> và{' '}
              <M>{'m'}</M> nằm trong dãy đó.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Số lần gạch, theo các số nguyên tố p ≤ √n:</p>
          <MB>{'\\sum_{p \\le \\sqrt n} \\frac{n}{p} \\approx n \\ln \\ln n'}</MB>
          <p>
            Với <M>{'n = 5 \\cdot 10^6'}</M>, <M>{'\\ln \\ln n \\approx 2{,}7'}</M>: khoảng <M>{'1{,}4 \\cdot 10^7'}</M> lần gạch. Cộng thêm <M>{'O(n)'}</M> cho khởi tạo và đếm cộng dồn,
            <M>{'O(1)'}</M> mỗi truy vấn. Bộ nhớ <M>{'O(n)'}</M>.
          </p>
          <ul>
            <li>C++: sàng đến 10^7 trong khoảng 0,1 giây; đến 10^8 với vector&lt;char&gt; cần 100 MB và khoảng 1 giây.</li>
            <li>
              Python: vòng lặp gạch viết tay quá chậm. Bản dưới dùng gán lát cắt <code>is_prime[i*i::i] = …</code> để cả vòng trong chạy bằng C. Đếm cộng dồn bằng{' '}
              <code>itertools.accumulate</code>.
            </li>
          </ul>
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
          maxHeight="34rem"
        />
        <Callout>
          <p>
            Dòng Python có hai neo (<code>@vong-j @gach</code>) vì một lệnh gán lát cắt làm cả vòng trong: mô phỏng dừng ở dòng đó cho mỗi số bị gạch.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Tràn số ở i * i"
          why={<p>Với n gần 2·10^9 và i kiểu int, i * i tràn trước khi so sánh, vòng lặp chạy sai.</p>}
          wrong={'for (int i = 2; i * i <= n; i++)'}
          right={'for (int i = 2; (long long)i * i <= n; i++)'}
        />
        <Mistake
          title="2. Quên đánh dấu 0 và 1"
          why={<p>Mảng khởi tạo toàn 1, vòng lặp bắt đầu từ 2 nên 0 và 1 vẫn được coi là nguyên tố. cnt[x] bị thừa 1.</p>}
          wrong={'vector<char> isPrime(n + 1, 1);\nfor (int i = 2; ...'}
          right={'vector<char> isPrime(n + 1, 1);\nisPrime[0] = 0;\nif (n >= 1) isPrime[1] = 0;\nfor (int i = 2; ...'}
        />
        <Mistake
          title="3. Gạch bội của cả hợp số"
          why={<p>Không kiểm tra isPrime[i] trước khi gạch: kết quả vẫn đúng nhưng chậm hơn hẳn, vì gạch lại bội của 4, 6, 8, 9, …</p>}
          wrong={'for (int i = 2; (long long)i * i <= n; i++)\n    for (int j = i * i; j <= n; j += i) isPrime[j] = 0;'}
          right={'for (int i = 2; (long long)i * i <= n; i++)\n    if (isPrime[i])\n        for (int j = i * i; j <= n; j += i) isPrime[j] = 0;'}
        />
        <Mistake
          title="4. Đếm lại từ đầu cho mỗi truy vấn"
          why={<p>Mỗi truy vấn đếm từ 1 đến x tốn O(n); 10^5 truy vấn thành 5·10^11 phép tính. Phải tính mảng cộng dồn một lần.</p>}
          wrong={'while (q--) {\n    cin >> x;\n    int c = 0;\n    for (int v = 2; v <= x; v++) c += isPrime[v];\n    cout << c << \'\\n\';\n}'}
          right={'for (int v = 1; v <= n; v++) cnt[v] = cnt[v - 1] + isPrime[v];\nwhile (q--) { cin >> x; cout << cnt[x] << \'\\n\'; }'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Cần biết tính nguyên tố của rất nhiều số, tất cả không vượt quá khoảng 10^7.</li>
            <li>Cần danh sách số nguyên tố nhỏ để làm việc khác: phân tích thừa số (A6), sàng trên đoạn (A5), hàm Euler (A10).</li>
            <li>Cùng khung "với mỗi i, duyệt các bội của i" giải được nhiều bài khác: đếm ước của mọi số đến n, tổng ước, ước nhỏ nhất.</li>
            <li>n tới 10^12 mà chỉ hỏi vài số: không sàng được, quay về thử chia (A3).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Cặp số nguyên tố sinh đôi',
              level: 'dễ',
              statement: <p>Đếm số cặp (p, p + 2) với p và p + 2 đều là số nguyên tố, p + 2 ≤ n ≤ 10^7.</p>,
              hints: [<>Sàng một lần rồi duyệt p.</>],
              solution: <p>Sàng đến n, đếm các p với isPrime[p] và isPrime[p + 2]. O(n log log n).</p>,
            },
            {
              title: 'Đếm ước của mọi số',
              level: 'trung bình',
              statement: <p>Với mọi x từ 1 đến n ≤ 10^6, tính số ước của x. In tổng các số ước.</p>,
              hints: [<>Đổi vai: thay vì tìm ước của x, với mỗi d hãy duyệt các bội của d.</>, <>Tổng n/1 + n/2 + … + n/n ≈ n ln n.</>],
              solution: <p>for d in 1..n: for x = d, 2d, … ≤ n: cnt[x]++. Tổng O(n log n). Tổng các cnt[x] cũng chính bằng Σ ⌊n/d⌋.</p>,
            },
            {
              title: 'Số có đúng k ước nguyên tố',
              level: 'trung bình',
              statement: <p>Cho n ≤ 10^7 và k. Đếm các x ≤ n có đúng k ước nguyên tố khác nhau (12 = 2²·3 có 2 ước nguyên tố).</p>,
              hints: [<>Khi sàng, mỗi số nguyên tố p "ghé thăm" mọi bội của nó.</>],
              solution: <p>Mảng f[x] = 0. Với mỗi p nguyên tố (theo sàng), duyệt mọi bội x của p (bắt đầu từ p, không phải p²) và tăng f[x]. Đếm x có f[x] = k. O(n log log n).</p>,
            },
            {
              title: 'Sàng tuyến tính',
              level: 'khó',
              statement: <p>Sửa sàng sao cho mỗi hợp số bị gạch đúng một lần, bởi ước nguyên tố nhỏ nhất của nó. Độ phức tạp đạt O(n).</p>,
              hints: [<>Giữ danh sách primes. Với mỗi i, gạch i·p cho các p trong primes.</>, <>Dừng khi p chia hết i: các số i·p' với p' &gt; p có ước nhỏ nhất là p, không phải p'.</>],
              solution: (
                <p>
                  for i = 2..n: nếu lp[i] = 0 thì lp[i] = i và thêm i vào primes. Với mỗi p trong primes, p ≤ lp[i] và i·p ≤ n: lp[i·p] = p. Mỗi số x bị gán đúng một lần với i = x / lp[x].
                  Mảng lp chính là mảng ước nhỏ nhất của bài A6.
                </p>
              ),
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
