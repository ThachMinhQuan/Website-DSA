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
        <Problem name="Nghịch đảo modulo" file={meta.problemFile}>
          <p>
            Cho <M>{'q'}</M> cặp <M>{'(a, m)'}</M>. Với mỗi cặp, tìm số nguyên <M>{'x'}</M> trong <M>{'[0, m)'}</M> sao cho <M>{'a \\cdot x \\equiv 1 \\pmod m'}</M>, hoặc in{' '}
            <M>{'-1'}</M> nếu không có.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'q'}</M>; mỗi dòng sau gồm <M>{'a, m'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le q \\le 2 \\cdot 10^5'}</M>; <M>{'0 \\le a \\le 10^9'}</M>; <M>{'2 \\le m \\le 10^9 + 7'}</M>. Nếu tồn tại, <M>{'x'}</M> là duy nhất trong{' '}
            <M>{'[0, m)'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p>Ví dụ 1: 3·4 = 12 ≡ 1 (mod 11). Với (6, 9): 6x luôn chia hết cho 3 nên không thể chia 9 dư 1.</p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thử mọi <M>{'x'}</M> từ 0 đến <M>{'m - 1'}</M> tốn <M>{'O(m)'}</M>, quá chậm với <M>{'m = 10^9'}</M>.
          </p>
          <p>
            Viết lại điều kiện: <M>{'a x \\equiv 1 \\pmod m'}</M> nghĩa là có số nguyên <M>{'y'}</M> để <M>{'a x + m y = 1'}</M>. Bài toán trở thành tìm hệ số nguyên của một tổ hợp tuyến tính.
            Đẳng thức Bézout nói: với mọi <M>{'a, b'}</M> luôn có <M>{'x, y'}</M> nguyên để <M>{'a x + b y = \\gcd(a, b)'}</M>. Vậy nghịch đảo tồn tại đúng khi <M>{'\\gcd(a, m) = 1'}</M>.
          </p>
          <p>
            Tìm <M>{'x, y'}</M> bằng cách mở rộng thuật toán Euclid (bài A7). Euclid đi từ <M>{'(a, b)'}</M> xuống <M>{'(b, a \\bmod b)'}</M>. Giả sử tầng dưới đã có{' '}
            <M>{'b x_1 + (a \\bmod b) y_1 = g'}</M>. Thay <M>{'a \\bmod b = a - \\lfloor a/b \\rfloor b'}</M>:
          </p>
          <MB>{'b x_1 + (a - \\lfloor a/b \\rfloor b) y_1 = a \\cdot y_1 + b \\cdot (x_1 - \\lfloor a/b \\rfloor y_1) = g'}</MB>
          <p>
            Vậy tầng hiện tại lấy <M>{'x = y_1'}</M>, <M>{'y = x_1 - \\lfloor a/b \\rfloor y_1'}</M>. Tầng cuối cùng <M>{'b = 0'}</M> có sẵn <M>{'x = 1, y = 0'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Bảng có một hàng cho mỗi tầng đệ quy. Đi xuống, mỗi hàng ghi <M>{'a, b, \\lfloor a/b \\rfloor'}</M>; quay lui, x và y được điền từ hàng cuối lên hàng đầu. Ngăn xếp lời gọi ở khung
          Biến cho thấy tầng nào đang chờ.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input="10 17" anchors={['goi', 'dung', 'gan-y']} cols={['a', 'b', 'a / b', 'x', 'y']} caption="extGcd(10, 17): đi xuống rồi quay lui" />
        <p className="prose-ctq">Hàng đầu cho 10·(−5) + 17·3 = 1, nên x = −5 ≡ 12 (mod 17).</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Chứng minh quy nạp theo số tầng. Tầng cuối <M>{'b = 0'}</M>: <M>{'a \\cdot 1 + 0 \\cdot 0 = a = \\gcd(a, 0)'}</M>. Nếu tầng dưới đúng, phép biến đổi ở mục 3 cho thấy tầng hiện
            tại cũng đúng, và <M>{'\\gcd(a, b) = \\gcd(b, a \\bmod b) = g'}</M> theo bài A7.
          </p>
          <p>
            <b>Khi nào có nghịch đảo.</b> Nếu <M>{'g = \\gcd(a, m) > 1'}</M> thì <M>{'a x + m y'}</M> luôn chia hết cho <M>{'g'}</M>, không thể bằng 1. Nếu <M>{'g = 1'}</M>, lấy modulo{' '}
            <M>{'m'}</M> hai vế của <M>{'a x + m y = 1'}</M> được <M>{'a x \\equiv 1'}</M>.
          </p>
          <p>
            <b>Duy nhất.</b> Nếu <M>{'a x \\equiv a x\' \\equiv 1'}</M> thì <M>{'m \\mid a(x - x\')'}</M>, mà <M>{'\\gcd(a, m) = 1'}</M> nên <M>{'m \\mid x - x\''}</M>. Trong{' '}
            <M>{'[0, m)'}</M> chỉ có một giá trị.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Số tầng bằng số vòng của Euclid: <M>{'O(\\log \\min(a, m))'}</M>, khoảng 45 tầng với số tới <M>{'10^9'}</M>. Bộ nhớ <M>{'O(\\log)'}</M> cho ngăn xếp đệ quy. Các hệ số luôn có trị
            tuyệt đối không vượt quá <M>{'m'}</M>, nên không tràn long long.
          </p>
          <ul>
            <li>C++: 2·10^5 truy vấn chạy rất nhanh.</li>
            <li>Python: đệ quy có chi phí gọi hàm nhưng độ sâu nhỏ. Python 3.8 trở lên có sẵn <code>pow(a, -1, m)</code>.</li>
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
            Khi <M>{'m = p'}</M> là số nguyên tố (thường là <M>{'10^9 + 7'}</M>), có cách khác: theo định lý Fermat nhỏ <M>{'a^{-1} \\equiv a^{p-2} \\pmod p'}</M>, tính bằng lũy thừa
            nhanh (bài A9). Euclid mở rộng dùng được cho mọi <M>{'m'}</M>, kể cả hợp số.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. In x âm"
          why={<p>Hệ số x có thể âm. Trong C++, (−5) % 17 = −5, chưa nằm trong [0, m).</p>}
          wrong={'return x % m;'}
          right={'return (x % m + m) % m;'}
        />
        <Mistake
          title="2. Không kiểm tra gcd"
          why={<p>Với gcd(a, m) &gt; 1, hàm vẫn trả về một x nào đó, nhưng a·x không đồng dư 1.</p>}
          wrong={'long long g = extGcd(a, m, x, y);\nreturn (x % m + m) % m;'}
          right={'long long g = extGcd(a, m, x, y);\nif (g != 1) return -1;\nreturn (x % m + m) % m;'}
        />
        <Mistake
          title="3. Dùng Fermat khi m không nguyên tố"
          why={<p>a^(m−2) chỉ là nghịch đảo khi m nguyên tố. Với m = 10: 3^8 mod 10 = 1, nhưng nghịch đảo của 3 là 7.</p>}
          wrong={'long long inv = power(a, m - 2, m);   // sai khi m là hợp số'}
          right={'long long inv = inverse(a, m);        // Euclid mở rộng, đúng với mọi m'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề yêu cầu chia theo modulo: tính (a / b) mod m thì nhân a với nghịch đảo của b.</li>
            <li>Tổ hợp C(n, k) theo modulo cần chia cho k!(n − k)! (bài A13).</li>
            <li>Phương trình nghiệm nguyên ax + by = c: có nghiệm khi gcd(a, b) chia hết c; nhân nghiệm của ax + by = g với c/g.</li>
            <li>Hệ phương trình đồng dư (bài A16).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Phương trình ax + by = c',
              level: 'trung bình',
              statement: <p>Cho a, b, c (|a|, |b|, |c| ≤ 10^9, a, b không đồng thời bằng 0). Tìm một cặp số nguyên x, y với ax + by = c, hoặc báo không có.</p>,
              hints: [<>Có nghiệm khi và chỉ khi gcd(a, b) chia hết c.</>, <>Nhân nghiệm của ax + by = g với c / g. Cẩn thận tràn số: dùng __int128 hoặc giảm x theo b/g trước.</>],
              solution: <p>Gọi extGcd(|a|, |b|), chỉnh dấu theo a, b; nếu c % g ≠ 0 thì không có nghiệm; ngược lại x = x0·(c/g), y = y0·(c/g).</p>,
            },
            {
              title: 'Chia theo modulo',
              level: 'dễ',
              statement: <p>Cho a, b (b không chia hết cho p) và p = 10^9 + 7. Tính (a / b) mod p, nghĩa là số x với b·x ≡ a.</p>,
              hints: [<>x = a · b^(−1) mod p.</>],
              solution: <p>Tính nghịch đảo của b rồi nhân với a, lấy modulo; dùng long long cho tích.</p>,
            },
            {
              title: 'Nghịch đảo của mọi số',
              level: 'khó',
              statement: <p>Cho số nguyên tố p ≤ 10^7. Tính nghịch đảo của mọi i từ 1 đến p − 1 trong O(p).</p>,
              hints: [<>Viết p = (p / i)·i + (p mod i), lấy modulo p.</>],
              solution: <p>inv[1] = 1; inv[i] = (p − p / i) · inv[p mod i] mod p. Đúng vì 0 ≡ (p/i)·i + (p mod i), nhân hai vế với inv[i]·inv[p mod i].</p>,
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
