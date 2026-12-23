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
        <Problem name="Ước chung lớn nhất" file={meta.problemFile}>
          <p>
            Cho <M>{'q'}</M> cặp số nguyên dương <M>{'(a, b)'}</M>. Với mỗi cặp, in ước chung lớn nhất (ƯCLN) và bội chung nhỏ nhất (BCNN) của chúng.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'q'}</M>; mỗi dòng sau gồm <M>{'a, b'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng, mỗi dòng gồm ƯCLN và BCNN.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le q \\le 2 \\cdot 10^5'}</M>; <M>{'1 \\le a, b \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cách theo định nghĩa: thử <M>{'d'}</M> từ <M>{'\\min(a, b)'}</M> giảm dần, dừng ở số đầu tiên chia hết cả hai. Với hai số nguyên tố cùng nhau cỡ <M>{'10^9'}</M>, phải thử gần{' '}
            <M>{'10^9'}</M> lần cho mỗi cặp.
          </p>
          <p>
            Hình dung bằng hình học: ƯCLN của <M>{'a'}</M> và <M>{'b'}</M> là cạnh của hình vuông lớn nhất lát kín được hình chữ nhật <M>{'a \\times b'}</M>. Cắt khỏi hình chữ nhật càng
            nhiều hình vuông cạnh <M>{'b'}</M> càng tốt. Phần thừa là hình chữ nhật <M>{'b \\times r'}</M> với <M>{'r = a \\bmod b'}</M>. Hình vuông nào lát kín được hình ban đầu cũng lát kín
            được phần thừa, và ngược lại. Lặp lại với phần thừa cho đến khi nó là một hình vuông.
          </p>
          <MB>{'\\gcd(a, b) = \\gcd(b, a \\bmod b), \\qquad \\gcd(a, 0) = a'}</MB>
          <p>
            BCNN suy ra từ ƯCLN: <M>{'\\mathrm{lcm}(a, b) = \\dfrac{a \\cdot b}{\\gcd(a, b)}'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Mỗi vòng lặp cắt đi các hình vuông viền đậm. Vùng tô nhạt là phần còn lại, có kích thước <M>{'a \\times b'}</M> mới. Khi phần còn lại hết, các hình vuông cuối cùng (viền dày) có
          cạnh bằng ƯCLN.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input="48 18" anchors={['du']} cols={['a', 'b', 'a / b', 'r']} caption="ƯCLN(48, 18): mỗi dòng là một phép chia có dư" />
        <p className="prose-ctq">48 = 2·18 + 12, 18 = 1·12 + 6, 12 = 2·6 + 0. ƯCLN = 6, BCNN = 48 / 6 · 18 = 144.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Viết <M>{'a = q \\cdot b + r'}</M>. Nếu <M>{'d'}</M> chia hết cả <M>{'a'}</M> và <M>{'b'}</M> thì <M>{'d'}</M> chia hết <M>{'r = a - q b'}</M>. Ngược lại nếu <M>{'d'}</M>{' '}
            chia hết <M>{'b'}</M> và <M>{'r'}</M> thì <M>{'d'}</M> chia hết <M>{'a = q b + r'}</M>. Hai cặp <M>{'(a, b)'}</M> và <M>{'(b, r)'}</M> có cùng tập ước chung, nên cùng ƯCLN.
          </p>
          <p>
            Vòng lặp dừng vì <M>{'b'}</M> giảm ngặt (<M>{'0 \\le r < b'}</M>). Khi <M>{'b = 0'}</M>, mọi số đều chia hết 0, nên ước chung lớn nhất của <M>{'a'}</M> và 0 là <M>{'a'}</M>.
          </p>
          <p>
            Công thức BCNN: viết <M>{'a = g a\', b = g b\''}</M> với <M>{'\\gcd(a\', b\') = 1'}</M>. Bội chung nhỏ nhất là <M>{'g a\' b\' = a \\cdot b / g'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Sau hai vòng liên tiếp, <M>{'a'}</M> giảm ít nhất một nửa: nếu <M>{'b \\le a/2'}</M> thì <M>{'r < b \\le a/2'}</M>; nếu <M>{'b > a/2'}</M> thì <M>{'r = a - b < a/2'}</M>. Vậy số
            vòng là <M>{'O(\\log \\min(a, b))'}</M>; với số tới <M>{'10^9'}</M>, tối đa khoảng 45 vòng (cặp Fibonacci liên tiếp).
          </p>
          <ul>
            <li>C++ và Python đều rất nhanh; trong Python nên dùng sẵn <code>math.gcd</code> (viết bằng C).</li>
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
          maxHeight="30rem"
        />
        <Callout>
          <p>
            Bản đệ quy một dòng: <code>long long g(long long a, long long b) {'{'} return b ? g(b, a % b) : a; {'}'}</code>. Độ sâu đệ quy chỉ khoảng 90 nên không lo tràn ngăn xếp.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Tràn số khi tính BCNN"
          why={<p>a · b tới 10^18 vừa long long, nhưng nếu a, b khai báo int thì a * b tính bằng int và tràn trước khi chia.</p>}
          wrong={'int a, b;\nlong long l = a * b / gcd(a, b);'}
          right={'long long a, b;\nlong long l = a / gcd(a, b) * b;'}
        />
        <Mistake
          title="2. Dùng phép trừ thay phép chia"
          why={<p>Bản "trừ số lớn cho số nhỏ" đúng nhưng chậm: với (10^9, 1) cần 10^9 lần trừ.</p>}
          wrong={'while (a != b) {\n    if (a > b) a -= b;\n    else b -= a;\n}'}
          right={'while (b != 0) {\n    long long r = a % b;\n    a = b; b = r;\n}'}
        />
        <Mistake
          title="3. Gán sai thứ tự"
          why={<p>Gán a = b trước khi tính a % b làm mất giá trị a cũ.</p>}
          wrong={'while (b != 0) {\n    a = b;\n    b = a % b;    // a đã bị ghi đè\n}'}
          right={'while (b != 0) {\n    long long r = a % b;\n    a = b;\n    b = r;\n}'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Chia đều, cắt đều, ghép thành nhóm bằng nhau lớn nhất: ƯCLN.</li>
            <li>Hai sự kiện lặp theo chu kỳ, hỏi lần trùng nhau tiếp theo: BCNN.</li>
            <li>Rút gọn phân số, hướng của vector nguyên (chia cả hai thành phần cho ƯCLN).</li>
            <li>ƯCLN của cả dãy: gcd(gcd(a1, a2), a3)…; ƯCLN của đoạn con nhiều lần: kết hợp với bảng thưa hoặc cây phân đoạn.</li>
            <li>Phương trình ax + by = c và nghịch đảo modulo: Euclid mở rộng (bài A8).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Rút gọn phân số',
              level: 'dễ',
              statement: <p>Cho phân số p/q (|p|, |q| ≤ 10^18, q ≠ 0). In dạng tối giản với mẫu dương.</p>,
              hints: [<>Chia cả tử và mẫu cho ƯCLN của |p| và |q|.</>, <>Mẫu âm thì đổi dấu cả tử và mẫu.</>],
              solution: <p>g = gcd(|p|, |q|); p /= g; q /= g; nếu q &lt; 0 thì p = −p, q = −q. Với p = 0 in 0/1.</p>,
            },
            {
              title: 'BCNN của dãy',
              level: 'trung bình',
              statement: <p>Cho n ≤ 50 số, mỗi số ≤ 50. Tính BCNN của cả dãy (kết quả có thể rất lớn, in đầy đủ).</p>,
              hints: [<>BCNN(1..50) vượt long long. Hãy nghĩ theo số mũ của từng số nguyên tố.</>],
              solution: <p>Với mỗi số nguyên tố p ≤ 50, lấy số mũ lớn nhất của p trong các số. Kết quả là tích p^max, nhân bằng số lớn (bài A11) hoặc dùng số nguyên của Python.</p>,
            },
            {
              title: 'Lát gạch hình chữ nhật',
              level: 'trung bình',
              statement: <p>Nền nhà a × b mét (a, b ≤ 10^9). Lát bằng gạch vuông giống nhau, cạnh nguyên mét, không cắt gạch. Tối thiểu bao nhiêu viên?</p>,
              hints: [<>Gạch càng to càng ít viên. Cạnh gạch phải chia hết cả a và b.</>],
              solution: <p>Cạnh lớn nhất là g = gcd(a, b). Số viên là (a/g)·(b/g), dùng long long.</p>,
            },
            {
              title: 'ƯCLN sau khi bỏ một phần tử',
              level: 'khó',
              statement: <p>Cho dãy n ≤ 2·10^5 số. Bỏ đi đúng một phần tử sao cho ƯCLN các phần tử còn lại lớn nhất. In giá trị đó.</p>,
              hints: [<>Tính ƯCLN tiền tố pre[i] và hậu tố suf[i].</>, <>Bỏ phần tử i thì ƯCLN còn lại là gcd(pre[i−1], suf[i+1]).</>],
              solution: <p>Hai mảng tiền tố, hậu tố như ý gợi ý, mỗi vị trí O(log) để gộp. Tổng O(n log V).</p>,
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
