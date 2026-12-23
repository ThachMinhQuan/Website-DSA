import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import pyLib from './code_lib.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Lũy thừa" file={meta.problemFile}>
          <p>
            Cho <M>{'q'}</M> bộ ba <M>{'(a, b, m)'}</M>. Với mỗi bộ, tính <M>{'a^b \\bmod m'}</M>. Quy ước <M>{'a^0 = 1'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'q'}</M>; mỗi dòng sau gồm <M>{'a, b, m'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le q \\le 2 \\cdot 10^5'}</M>; <M>{'0 \\le a, b \\le 10^{18}'}</M>; <M>{'1 \\le m \\le 10^9 + 7'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Nhân <M>{'a'}</M> với chính nó <M>{'b'}</M> lần (lấy modulo sau mỗi lần) tốn <M>{'O(b)'}</M>: với <M>{'b = 10^{18}'}</M> là không thể.
          </p>
          <p>
            Bình phương liên tiếp cho ra các lũy thừa với số mũ gấp đôi rất nhanh: <M>{'a, a^2, a^4, a^8, \\dots'}</M>, mỗi số chỉ cần một phép nhân từ số trước. Mọi số mũ{' '}
            <M>{'b'}</M> đều là tổng các lũy thừa của 2, chính là cách viết <M>{'b'}</M> ở cơ số 2 (bài A2). Ví dụ <M>{'13 = 1101_{(2)} = 8 + 4 + 1'}</M>:
          </p>
          <MB>{'a^{13} = a^{8} \\cdot a^{4} \\cdot a^{1}'}</MB>
          <p>
            Vậy đi qua các bit của <M>{'b'}</M> từ thấp lên cao. Giữ <M>{'a'}</M> là <M>{'a^{2^k}'}</M> ứng với bit thứ <M>{'k'}</M>; bit nào bằng 1 thì nhân <M>{'a'}</M> vào kết quả. Sau
            mỗi bit, bình phương <M>{'a'}</M> và bỏ bit đó khỏi <M>{'b'}</M>. Mọi phép nhân đều lấy modulo <M>{'m'}</M> để số luôn nhỏ, nhờ tính chất{' '}
            <M>{'(x \\cdot y) \\bmod m = ((x \\bmod m)(y \\bmod m)) \\bmod m'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Hàng ô là các bit của <M>{'b'}</M>, bit 0 ở bên phải. Bit đã xét bằng 1 có viền đôi (đã nhân vào kết quả), bằng 0 có viền chấm. Bảng bên dưới ghi giá trị <M>{'a^{2^k}'}</M> và kết
          quả sau mỗi vòng.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input="3 13 100" anchors={['vong', 'nhan', 'binh-phuong']} cols={['k', 'b', 'a', 'res']} caption="3^13 mod 100" />
        <p className="prose-ctq">
          Kiểm tra: <M>{'3^{13} = 1\\,594\\,323'}</M>, chia 100 dư 23. Chỉ 4 vòng lặp thay vì 13 lần nhân.
        </p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>Gọi a₀, b₀ là giá trị ban đầu. Bất biến ở đầu mỗi vòng lặp:</p>
          <MB>{'\\mathrm{res} \\cdot a^{b} \\equiv a_0^{b_0} \\pmod m'}</MB>
          <ul>
            <li>
              Lúc đầu <M>{'\\mathrm{res} = 1, a = a_0, b = b_0'}</M>: đúng.
            </li>
            <li>
              Nếu <M>{'b'}</M> lẻ: <M>{'a^b = a \\cdot (a^2)^{(b-1)/2}'}</M>. Sau khi <M>{'\\mathrm{res} \\leftarrow \\mathrm{res} \\cdot a'}</M>, <M>{'a \\leftarrow a^2'}</M>,{' '}
              <M>{'b \\leftarrow \\lfloor b/2 \\rfloor'}</M>, tích vẫn giữ nguyên.
            </li>
            <li>
              Nếu <M>{'b'}</M> chẵn: <M>{'a^b = (a^2)^{b/2}'}</M>, chỉ bình phương <M>{'a'}</M> và chia đôi <M>{'b'}</M>.
            </li>
            <li>
              Khi <M>{'b = 0'}</M>: <M>{'\\mathrm{res} \\cdot 1 \\equiv a_0^{b_0}'}</M>, nên res là đáp án.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi vòng <M>{'b'}</M> giảm một nửa: <M>{'\\lfloor \\log_2 b \\rfloor + 1 \\le 60'}</M> vòng, mỗi vòng tối đa hai phép nhân. Thời gian <M>{'O(\\log b)'}</M>, bộ nhớ{' '}
            <M>{'O(1)'}</M>.
          </p>
          <ul>
            <li>C++: 2·10^5 truy vấn, mỗi truy vấn khoảng 120 phép nhân có modulo: nhanh.</li>
            <li>
              Python: vòng lặp viết tay tốn hơn 2 giây cho 2·10^5 truy vấn với b gần 10^18 (xem số đo). Hàm có sẵn <code>pow(a, b, m)</code> chạy cùng thuật toán bằng C, nhanh khoảng gấp
              đôi nhưng vẫn sát 1 giây vì phần đọc dữ liệu và đổi số lớn. Khi đi thi bằng Python hãy dùng <code>pow</code> (tab "Python dùng thư viện").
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
            { id: 'py-lib', label: 'Python dùng thư viện', lang: 'python', src: pyLib },
          ]}
          lineNotes={lineNotes}
          maxHeight="30rem"
        />
        <Callout>
          <p>
            Bản đệ quy theo chia để trị: <M>{'a^b = (a^{b/2})^2'}</M> nếu <M>{'b'}</M> chẵn, nhân thêm <M>{'a'}</M> nếu <M>{'b'}</M> lẻ. Cùng độ phức tạp; bản vòng lặp không tốn ngăn xếp.
            Cùng ý tưởng áp dụng cho bất kỳ phép nhân có tính kết hợp: nhân ma trận (bài A17), hợp các phép biến đổi.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên rút gọn a trước"
          why={<p>a tới 10^18 thì a * a tràn long long ngay lần bình phương đầu.</p>}
          wrong={'long long res = 1;\nwhile (b > 0) { ... a = a * a % m; ... }'}
          right={'long long res = 1 % m;\na %= m;\nwhile (b > 0) { ... a = a * a % m; ... }'}
        />
        <Mistake
          title="2. Modulo lớn hơn khoảng 3·10^9"
          why={<p>Khi m vượt khoảng 3·10^9, a * a vượt 9,2·10^18 dù a &lt; m. Dùng __int128 cho phép nhân.</p>}
          wrong={'res = res * a % m;           // m = 10^12: tràn'}
          right={'res = (__int128)res * a % m; // đủ chỗ cho tích 128 bit'}
        />
        <Mistake
          title="3. Đệ quy gọi hai lần"
          why={<p>Gọi power(a, b/2) hai lần để nhân với nhau làm mất hết lợi ích: số lời gọi thành O(b).</p>}
          wrong={'long long p(long long a, long long b) {\n    if (b == 0) return 1;\n    return p(a, b / 2) * p(a, b / 2) % M * (b % 2 ? a : 1) % M;\n}'}
          right={'long long p(long long a, long long b) {\n    if (b == 0) return 1;\n    long long h = p(a, b / 2);\n    return h * h % M * (b % 2 ? a : 1) % M;\n}'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Số mũ rất lớn (tới 10^18), kết quả lấy theo modulo.</li>
            <li>Nghịch đảo theo modulo nguyên tố p: a^(p − 2) (định lý Fermat nhỏ).</li>
            <li>Lặp lại một phép biến đổi tuyến tính b lần: lũy thừa ma trận (bài A17), ví dụ Fibonacci thứ 10^18.</li>
            <li>Kiểm tra số nguyên tố Miller-Rabin (bài A18) dùng lũy thừa nhanh làm bước chính.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chữ số tận cùng',
              level: 'dễ',
              statement: <p>Tìm 3 chữ số tận cùng của 7^b với b ≤ 10^18 (in đủ 3 chữ số, kể cả chữ số 0 ở đầu).</p>,
              hints: [<>Ba chữ số tận cùng là số dư khi chia cho 1000.</>],
              solution: <p>power(7, b, 1000), in bằng printf("%03lld").</p>,
            },
            {
              title: 'Tổng cấp số nhân',
              level: 'trung bình',
              statement: <p>Tính (1 + a + a² + … + a^n) mod p với p = 10^9 + 7 nguyên tố, n ≤ 10^18.</p>,
              hints: [<>Công thức (a^(n+1) − 1)/(a − 1) cần chia theo modulo: nhân với nghịch đảo.</>, <>Trường hợp a mod p = 1 phải xử lý riêng.</>],
              solution: <p>Nếu a ≡ 1 thì đáp án là (n + 1) mod p. Ngược lại tính (power(a, n + 1) − 1)·power(a − 1, p − 2) mod p, nhớ cộng p trước khi lấy modulo để không âm.</p>,
            },
            {
              title: 'Nhân hai số lớn theo modulo',
              level: 'khó',
              statement: <p>Tính a·b mod m với a, b, m ≤ 10^18 mà không dùng __int128.</p>,
              hints: [<>Áp dụng ý tưởng lũy thừa nhanh cho phép cộng: a·b = a·(tổng các bit của b).</>],
              solution: <p>"Nhân Ấn Độ": res = 0; khi b &gt; 0, nếu bit thấp bằng 1 thì res = (res + a) mod m; a = 2a mod m; b &gt;&gt;= 1. Mọi số luôn &lt; 2m &lt; 2^63. O(log b).</p>,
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
