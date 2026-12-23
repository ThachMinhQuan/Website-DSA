import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Phân tích thừa số" file={meta.problemFile}>
          <p>
            Cho <M>{'q'}</M> số nguyên <M>{'x'}</M>. Phân tích từng số thành tích các thừa số nguyên tố, viết theo thứ tự thừa số tăng dần, dạng <code>p^e</code> nếu số mũ{' '}
            <M>{'e > 1'}</M>, nối bằng <code> * </code>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'q'}</M>; dòng 2 gồm <M>{'q'}</M> số <M>{'x'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le q \\le 10^5'}</M>; <M>{'2 \\le x \\le 10^6'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Phân tích một số bằng thử chia: lấy <M>{'d = 2, 3, \\dots'}</M>; khi <M>{'d'}</M> chia hết <M>{'x'}</M> thì chia đến hết, ghi <M>{'d'}</M> và số mũ. Dừng khi{' '}
            <M>{'d^2 > x'}</M>; nếu <M>{'x > 1'}</M> còn lại thì đó là một thừa số nguyên tố. Mỗi số tốn <M>{'O(\\sqrt x)'}</M>, với <M>{'10^5'}</M> số tới <M>{'10^6'}</M> là khoảng{' '}
            <M>{'10^8'}</M> phép chia: sát giới hạn.
          </p>
          <p>
            Phần tốn thời gian là <b>tìm</b> ước nguyên tố nhỏ nhất. Nếu có sẵn bảng <code>spf[v]</code> (smallest prime factor) cho mọi <M>{'v \\le N'}</M> thì phân tích chỉ còn:
          </p>
          <MB>{'x \\to x / \\mathrm{spf}[x] \\to \\dots \\to 1'}</MB>
          <p>
            Bảng spf dựng được bằng chính sàng Eratosthenes: khi gạch bội <M>{'j'}</M> của số nguyên tố <M>{'i'}</M>, ghi <M>{'\\mathrm{spf}[j] = i'}</M> nếu <M>{'j'}</M> chưa có giá
            trị. Vì <M>{'i'}</M> duyệt tăng dần, giá trị ghi đầu tiên là ước nguyên tố nhỏ nhất.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Pha đầu dựng bảng spf, ô viền đôi là số nguyên tố, ô viền chấm là hợp số đã có ước nhỏ nhất. Pha sau phân tích x: mỗi dòng bên phải là một lần chia cho spf của số hiện tại.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Phân tích 60 khi đã có bảng spf (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input="60" anchors={['pt-tra', 'pt-ghi']} cols={['x', 'spf[x]', 'kết quả']} caption="Tra bảng rồi chia hết mức" />
        <p className="prose-ctq">60 = 2² · 3 · 5: ba lần tra bảng, bốn phép chia.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bảng spf đúng.</b> Với hợp số <M>{'j'}</M> có ước nguyên tố nhỏ nhất <M>{'p'}</M>: <M>{'j \\ge p^2'}</M> nên <M>{'j'}</M> nằm trong dãy bội được duyệt khi <M>{'i = p'}</M>.
            Mọi lần duyệt trước đó dùng số nguyên tố nhỏ hơn <M>{'p'}</M>, không chia hết <M>{'j'}</M>, nên <M>{'\\mathrm{spf}[j]'}</M> vẫn còn 0 và được gán <M>{'p'}</M>. Các lần sau
            không ghi đè. Số nguyên tố <M>{'i'}</M> không bị ai gán nên còn 0 khi đến lượt, được gán chính nó.
          </p>
          <p>
            <b>Phân tích đúng.</b> Mỗi vòng lấy <M>{'p = \\mathrm{spf}[x]'}</M>, ước nguyên tố nhỏ nhất của phần còn lại, rồi chia hết. Phần còn lại không còn ước <M>{'p'}</M>, nên{' '}
            <M>{'\\mathrm{spf}'}</M> của nó lớn hơn <M>{'p'}</M>: các thừa số ra theo thứ tự tăng và không lặp.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Dựng bảng: <M>{'O(N \\log \\log N)'}</M> thời gian, <M>{'O(N)'}</M> bộ nhớ. Mỗi lần phân tích: mỗi phép chia làm <M>{'x'}</M> giảm ít nhất một nửa, nên tối đa{' '}
            <M>{'\\log_2 x \\approx 20'}</M> phép chia với <M>{'x \\le 10^6'}</M>. Cả bài <M>{'O(N \\log \\log N + q \\log N)'}</M>.
          </p>
          <ul>
            <li>C++: dựng bảng đến 10^7 (40 MB với int) chạy dưới 0,2 giây.</li>
            <li>Python: vòng gạch có điều kiện không dùng được gán lát cắt, nên dựng bảng đến 10^6 đã tốn phần lớn thời gian (xem số đo).</li>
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
            Chỉ phân tích một vài số lớn (tới 10^12) thì không dựng bảng được: thử chia đến <M>{'\\sqrt x'}</M> như bài A3, chia hết mức mỗi khi tìm được ước. Số tới 10^18: dùng Pollard
            rho (bài A18).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Ghi đè spf"
          why={<p>Gán spf[j] = i không điều kiện làm 12 nhận 3 thay vì 2, vì i = 3 đến sau i = 2.</p>}
          wrong={'for (long long j = (long long)i * i; j <= N; j += i)\n    spf[j] = i;'}
          right={'for (long long j = (long long)i * i; j <= N; j += i)\n    if (spf[j] == 0) spf[j] = i;'}
        />
        <Mistake
          title="2. Dừng vòng i ở √N"
          why={<p>Sàng thường dừng ở √N được, nhưng ở đây số nguyên tố lớn hơn √N cần gán spf[i] = i. Dừng sớm làm spf của chúng bằng 0 và vòng phân tích không bao giờ kết thúc.</p>}
          wrong={'for (int i = 2; (long long)i * i <= N; i++)\n    if (spf[i] == 0) { spf[i] = i; ... }'}
          right={'for (int i = 2; i <= N; i++)\n    if (spf[i] == 0) { spf[i] = i; ... }'}
        />
        <Mistake
          title="3. Phân tích x = 1 hoặc x vượt N"
          why={<p>spf chỉ có N + 1 ô. Đọc spf[x] với x &gt; N là ngoài mảng. Phải sàng đến số lớn nhất cần phân tích.</p>}
          wrong={'buildSpf(1000);\nfactorize(5000);'}
          right={'buildSpf(*max_element(xs.begin(), xs.end()));\nfor (int x : xs) factorize(x);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Rất nhiều số cần phân tích, tất cả ≤ 10^7: dựng spf.</li>
            <li>Bài về ước số, ƯCLN của nhiều số, số mũ của thừa số nguyên tố trong tích hoặc giai thừa.</li>
            <li>Tính hàm số học (số ước, tổng ước, hàm Euler) của nhiều số: phân tích bằng spf rồi áp công thức (bài A10).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Số ước của mọi số',
              level: 'dễ',
              statement: <p>Cho q ≤ 10^5 số x ≤ 10^6. In số ước dương của từng số.</p>,
              hints: [<>Nếu x = p1^e1 · p2^e2 · … thì số ước là (e1 + 1)(e2 + 1)…</>],
              solution: <p>Phân tích bằng spf, nhân các (e + 1). O(log x) mỗi số.</p>,
            },
            {
              title: 'Tích có chính phương không',
              level: 'trung bình',
              statement: <p>Cho n ≤ 10^5 số, mỗi số ≤ 10^6. Tích của chúng có phải số chính phương không?</p>,
              hints: [<>Tích là số chính phương khi mọi số mũ trong phân tích đều chẵn.</>, <>Cộng dồn số mũ của từng số nguyên tố qua mọi số.</>],
              solution: <p>Mảng cnt[p] cộng số mũ của p qua mọi số (phân tích bằng spf). Kiểm tra mọi cnt[p] chẵn. Không bao giờ nhân trực tiếp vì tích quá lớn.</p>,
            },
            {
              title: 'Số mũ của p trong n!',
              level: 'trung bình',
              statement: <p>Cho n ≤ 10^18 và số nguyên tố p. Tìm số mũ lớn nhất e để p^e chia hết n!.</p>,
              hints: [<>Đếm số bội của p, của p², của p³, … trong 1..n.</>],
              solution: <p>e = ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + … (công thức Legendre). Lặp chia n cho p đến khi bằng 0, cộng các thương. O(log_p n).</p>,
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
