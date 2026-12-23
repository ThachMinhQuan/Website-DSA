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
        <Problem name="Bao hàm" file={meta.problemFile}>
          <p>
            Cho số <M>{'N'}</M> và <M>{'k'}</M> số nguyên dương <M>{'a_1, \\dots, a_k'}</M>. Đếm số các số nguyên <M>{'x'}</M> trong <M>{'[1, N]'}</M> chia hết cho ít nhất một số{' '}
            <M>{'a_i'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'N\\ k'}</M>; dòng 2 gồm <M>{'k'}</M> số <M>{'a_i'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> một số nguyên.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le N \\le 10^{18}'}</M>; <M>{'1 \\le k \\le 15'}</M>; <M>{'1 \\le a_i \\le 10^{18}'}</M> (các <M>{'a_i'}</M> có thể trùng nhau hoặc chia hết cho
            nhau).
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Duyệt từng <M>{'x'}</M> tốn <M>{'O(N \\cdot k)'}</M>, không thể với <M>{'N = 10^{18}'}</M>. Đếm riêng từng loại thì dễ: số bội của <M>{'a'}</M> trong <M>{'[1, N]'}</M> là{' '}
            <M>{'\\lfloor N/a \\rfloor'}</M>. Nhưng cộng <M>{'\\lfloor N/2 \\rfloor + \\lfloor N/3 \\rfloor'}</M> thì số 6, 12, … bị đếm hai lần, phải trừ đi một lần.
          </p>
          <p>
            <b>Nguyên lý bao hàm loại trừ</b> (inclusion–exclusion) tổng quát hóa việc "cộng rồi trừ phần đếm trùng" cho <M>{'k'}</M> tập <M>{'A_1, \\dots, A_k'}</M>:
          </p>
          <MB>{'|A_1 \\cup \\dots \\cup A_k| = \\sum_{\\emptyset \\ne S \\subseteq \\{1..k\\}} (-1)^{|S|+1} \\left| \\bigcap_{i \\in S} A_i \\right|'}</MB>
          <p>
            Với ba tập: <M>{'|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|'}</M>.
          </p>
          <p>
            Ở bài này <M>{'A_i'}</M> là tập bội của <M>{'a_i'}</M>. Một số chia hết cho mọi <M>{'a_i'}</M> với <M>{'i \\in S'}</M> khi và chỉ khi nó chia hết cho{' '}
            <M>{'\\mathrm{BCNN}(S)'}</M>, nên <M>{'|\\bigcap_{i \\in S} A_i| = \\lfloor N / \\mathrm{BCNN}(S) \\rfloor'}</M>. Duyệt <M>{'2^k - 1'}</M> tập con bằng mặt nạ bit (bài A12).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Mỗi bước xét một tập con S: các vòng của S tô đậm trong biểu đồ Venn (với k ≤ 3), phần giao là vùng đậm nhất. Bảng bên dưới ghi BCNN, số bội và dấu của từng tập. Tập có BCNN
          vượt N bị gạch: đóng góp bằng 0.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">N = 100, các số 2, 3, 5 (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input={'100 3\n2 3 5'} anchors={['cong', 'tru']} cols={['mask', 'l', 'cnt', 'ans']} caption="Một dòng cho mỗi tập con, sau khi cộng hoặc trừ" />
        <p className="prose-ctq">50 + 33 + 20 − 16 − 10 − 6 + 3 = 74. Phần bù 100 − 74 = 26 là số các số nguyên tố cùng nhau với 30 trong 1..100.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Xét một số <M>{'x'}</M> thuộc đúng <M>{'t \\ge 1'}</M> tập trong <M>{'A_1, \\dots, A_k'}</M>. Trong vế phải, <M>{'x'}</M> được đếm ở mọi tập con <M>{'S'}</M> của{' '}
            <M>{'t'}</M> tập đó: có <M>{'\\binom{t}{j}'}</M> tập <M>{'S'}</M> cỡ <M>{'j'}</M>, mỗi tập mang dấu <M>{'(-1)^{j+1}'}</M>. Tổng số lần:
          </p>
          <MB>{'\\sum_{j=1}^{t} (-1)^{j+1}\\binom{t}{j} = 1 - \\sum_{j=0}^{t} (-1)^{j}\\binom{t}{j} = 1 - (1 - 1)^t = 1'}</MB>
          <p>
            Vậy mỗi số trong hợp được đếm đúng một lần; số không thuộc tập nào được đếm 0 lần. Phần <M>{'\\lfloor N / \\mathrm{BCNN}(S) \\rfloor'}</M> đúng vì <M>{'a_i \\mid x'}</M> với
            mọi <M>{'i \\in S'}</M> tương đương <M>{'\\mathrm{BCNN}(S) \\mid x'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            <M>{'2^k - 1'}</M> tập con, mỗi tập tính BCNN qua tối đa <M>{'k'}</M> lần gcd (<M>{'O(\\log V)'}</M> mỗi lần): <M>{'O(2^k \\cdot k \\log V)'}</M>. Với <M>{'k = 15'}</M> là
            khoảng 5·10^5 lần gcd. Bộ nhớ <M>{'O(k)'}</M>.
          </p>
          <ul>
            <li>C++ và Python đều chạy rất nhanh với k = 15 (xem số đo). Với k = 20 (10^6 tập con), C++ vẫn kịp, Python sẽ cần vài giây.</li>
            <li>
              Tăng tốc: tính BCNN của mặt nạ từ mặt nạ bỏ bit thấp nhất, <code>l[m] = lcm(l[m &amp; (m − 1)], a[ctz(m)])</code>, chỉ một gcd mỗi tập; hoặc duyệt đệ quy và cắt nhánh ngay
              khi BCNN vượt N.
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
          maxHeight="32rem"
        />
        <Callout>
          <p>
            Đếm phần bù (số <b>không</b> chia hết cho số nào) bằng <M>{'N - \\text{đáp án}'}</M>, hoặc đổi dấu: <M>{'\\sum_{S} (-1)^{|S|} \\lfloor N/\\mathrm{BCNN}(S) \\rfloor'}</M> kể cả
            <M>{'S = \\emptyset'}</M> (BCNN = 1). Đây là cách tính hàm phi Euler ở bài A10.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng tích thay cho BCNN"
          why={<p>Với 4 và 6, số chia hết cho cả hai là bội của 12, không phải bội của 24. Tích chỉ đúng khi các số đôi một nguyên tố cùng nhau.</p>}
          wrong={'l = l * a[i];'}
          right={'l = l / __gcd(l, a[i]) * a[i];'}
        />
        <Mistake
          title="2. Tràn số khi tính BCNN"
          why={<p>BCNN của vài số lớn vượt 10^18 rất nhanh và tràn long long, cho số âm hoặc số sai. Phải kiểm tra trước khi nhân.</p>}
          wrong={'long long g = __gcd(l, a[i]);\nl = l / g * a[i];\nif (l > N) over = true;'}
          right={'long long g = __gcd(l, a[i]);\nif (l / g > N / a[i]) over = true;\nelse l = l / g * a[i];'}
        />
        <Mistake
          title="3. Sai dấu"
          why={<p>Tập lẻ phần tử cộng, chẵn phần tử trừ. Đảo lại sẽ ra số âm.</p>}
          wrong={'if (__builtin_popcount(mask) % 2 == 0) ans += cnt;\nelse ans -= cnt;'}
          right={'if (__builtin_popcount(mask) % 2 == 1) ans += cnt;\nelse ans -= cnt;'}
        />
        <Mistake
          title="4. Viết 1 << k với mask kiểu int khi k lớn"
          why={<p>Bài này k ≤ 15 nên không sao, nhưng với k ≥ 31 thì 1 &lt;&lt; k tràn. Dù vậy 2^31 tập con đã quá chậm: k lớn cần cách khác.</p>}
          wrong={'for (int mask = 1; mask < (1 << k); mask++)  // k = 40'}
          right={'// k lớn: duyệt đệ quy, cắt nhánh khi BCNN > N\n// (với a_i ≥ 2 chỉ có khoảng log2(N) phần tử trong một tập còn sống)'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Đếm số chia hết cho ít nhất một", "không chia hết cho số nào", "nguyên tố cùng nhau với n" trong một đoạn lớn.</li>
            <li>Số ràng buộc k nhỏ (≤ 20) nhưng miền giá trị rất lớn.</li>
            <li>Đếm đối tượng "thỏa ít nhất một điều kiện" mà đếm "thỏa đồng thời một nhóm điều kiện" thì dễ.</li>
            <li>Đếm hoán vị không có điểm cố định, đếm toàn ánh: cũng là bao hàm loại trừ với công thức tổ hợp (bài A13).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Nguyên tố cùng nhau trong đoạn',
              level: 'trung bình',
              statement: <p>Cho L ≤ R ≤ 10^18 và m ≤ 10^12. Đếm số x trong [L, R] có gcd(x, m) = 1.</p>,
              hints: [<>Đếm trên [1, R] trừ đi trên [1, L − 1].</>, <>m ≤ 10^12 có không quá 11 ước nguyên tố khác nhau.</>],
              solution: <p>Phân tích m (bài A10) lấy các ước nguyên tố p_1..p_t. f(X) = Σ (−1)^|S| ⌊X / ∏p⌋ trên mọi S. Đáp án f(R) − f(L − 1). 2^11 tập con.</p>,
            },
            {
              title: 'Hoán vị không điểm cố định',
              level: 'trung bình',
              statement: <p>Đếm số hoán vị p của 1..n (n ≤ 10^6) sao cho p_i ≠ i với mọi i, mod 10^9 + 7.</p>,
              hints: [<>A_i là tập hoán vị có p_i = i. Giao của j tập có (n − j)! phần tử.</>],
              solution: <p>D(n) = Σ_{'{'}j=0..n{'}'} (−1)^j C(n, j) (n − j)! = Σ (−1)^j n! / j!. Tính bằng bảng giai thừa và nghịch đảo (bài A13), O(n).</p>,
            },
            {
              title: 'Đếm theo nhiều điều kiện về chữ số',
              level: 'khó',
              statement: <p>Có bao nhiêu xâu độ dài n ≤ 10^6 gồm các chữ số 0–9 chứa đủ cả 10 chữ số? (mod 10^9 + 7)</p>,
              hints: [<>A_d là tập xâu không chứa chữ số d. Cần đếm phần bù của hợp.</>, <>Xâu không chứa j chữ số cho trước: (10 − j)^n.</>],
              solution: <p>Σ_{'{'}j=0..10{'}'} (−1)^j C(10, j) (10 − j)^n, mỗi lũy thừa tính bằng lũy thừa nhanh (bài A9).</p>,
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
