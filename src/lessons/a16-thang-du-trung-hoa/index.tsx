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
        <Problem name="Hệ đồng dư" file={meta.problemFile}>
          <p>
            Cho <M>{'T'}</M> hệ phương trình đồng dư. Mỗi hệ gồm <M>{'k'}</M> phương trình <M>{'x \\equiv r_i \\pmod{m_i}'}</M>. Tìm nghiệm nguyên nhỏ nhất không âm của từng hệ, hoặc in{' '}
            <code>-1</code> nếu hệ vô nghiệm. Các modulo không nhất thiết nguyên tố cùng nhau.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'T'}</M>. Mỗi hệ: một dòng <M>{'k'}</M>, rồi <M>{'k'}</M> dòng <M>{'r_i\\ m_i'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'T'}</M> dòng.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'T \\le 10^4'}</M>; <M>{'1 \\le k \\le 10'}</M>; <M>{'1 \\le m_i \\le 10^9'}</M>; <M>{'0 \\le r_i < m_i'}</M>; BCNN của các <M>{'m_i'}</M> trong một hệ
            không vượt <M>{'10^{18}'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Bài toán cổ "Hàn Tín điểm binh": số lính xếp hàng 3 dư 2, hàng 5 dư 3, hàng 7 dư 2. Thử lần lượt <M>{'x = 0, 1, 2, \\dots'}</M> tốn tới BCNN các modulo bước, tức{' '}
            <M>{'10^{18}'}</M>.
          </p>
          <p>
            Ý tưởng: <b>gộp hai phương trình thành một</b>, lặp lại <M>{'k - 1'}</M> lần. Giả sử đã biết <M>{'x \\equiv R \\pmod{M}'}</M>, tức <M>{'x = R + M t'}</M>. Thêm điều kiện{' '}
            <M>{'x \\equiv r \\pmod{m}'}</M>:
          </p>
          <MB>{'R + M t \\equiv r \\pmod{m} \\iff M t \\equiv r - R \\pmod{m}'}</MB>
          <p>
            Đặt <M>{'g = \\gcd(M, m)'}</M>. Phương trình có nghiệm <M>{'t'}</M> khi và chỉ khi <M>{'g \\mid (r - R)'}</M>. Khi đó chia cả hai vế và modulo cho <M>{'g'}</M>, rồi nhân với
            nghịch đảo của <M>{'M/g'}</M> theo modulo <M>{'m/g'}</M> (lấy từ Euclid mở rộng, bài A8):
          </p>
          <MB>{'t \\equiv \\frac{r - R}{g} \\cdot \\left(\\frac{M}{g}\\right)^{-1} \\pmod{\\frac{m}{g}}, \\qquad x \\equiv R + M t \\pmod{\\mathrm{BCNN}(M, m)}'}</MB>
          <p>
            Với 2 (mod 3) và 3 (mod 5): <M>{'3t \\equiv 1 \\pmod 5'}</M> cho <M>{'t = 2'}</M>, <M>{'x \\equiv 8 \\pmod{15}'}</M>. Gộp tiếp với 2 (mod 7): <M>{'15t \\equiv -6 \\pmod 7'}</M>{' '}
            cho <M>{'t = 1'}</M>, <M>{'x \\equiv 23 \\pmod{105}'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Mỗi hàng chấm các số trên trục 0..BCNN − 1 thỏa một phương trình. Hàng "gộp" là phương trình hiện có, sau mỗi lần gộp chỉ còn các chấm nằm ở mọi hàng đã xét. Vạch dọc là nghiệm
          thử x = R + M·t.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Hàn Tín điểm binh (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input={'3\n2 3\n3 5\n2 7'} anchors={['gop-x']} cols={['g', 't', 'R', 'M']} caption="Phương trình gộp sau mỗi lần thêm một phương trình" />
        <p className="prose-ctq">Lần đầu gộp với x ≡ 0 (mod 1) cho chính phương trình thứ nhất. Đáp số 23.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Điều kiện có nghiệm.</b> Nếu <M>{'Mt - r + R = m s'}</M> thì <M>{'r - R = Mt - ms'}</M> chia hết cho <M>{'g'}</M>. Ngược lại, nếu <M>{'g \\mid (r - R)'}</M> thì theo Bézout
            có <M>{'p, q'}</M> với <M>{'Mp + mq = g'}</M>; nhân với <M>{'(r - R)/g'}</M> được một nghiệm <M>{'t'}</M>.
          </p>
          <p>
            <b>Tập nghiệm mới.</b> Hai nghiệm <M>{'x_1, x_2'}</M> của cả hai phương trình có <M>{'M \\mid x_1 - x_2'}</M> và <M>{'m \\mid x_1 - x_2'}</M>, tức{' '}
            <M>{'\\mathrm{BCNN}(M, m) \\mid x_1 - x_2'}</M>. Ngược lại, cộng một bội của BCNN vào một nghiệm vẫn được nghiệm. Vậy tập nghiệm đúng là một lớp đồng dư modulo BCNN.
          </p>
          <p>
            <b>Trường hợp nguyên tố cùng nhau.</b> Khi các <M>{'m_i'}</M> đôi một nguyên tố cùng nhau, <M>{'g'}</M> luôn bằng 1 nên hệ luôn có nghiệm duy nhất modulo{' '}
            <M>{'m_1 m_2 \\cdots m_k'}</M>: đó là định lý thặng dư Trung Hoa.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi lần gộp tốn một lần Euclid mở rộng: <M>{'O(\\log \\min(M, m))'}</M>. Cả hệ <M>{'O(k \\log V)'}</M>. Bộ nhớ <M>{'O(1)'}</M> (Euclid mở rộng đệ quy sâu{' '}
            <M>{'O(\\log V)'}</M>).
          </p>
          <ul>
            <li>C++: 10^4 hệ × 10 phương trình chạy rất nhanh. Cẩn thận tràn số ở M·t, dùng __int128.</li>
            <li>Python: số nguyên không giới hạn nên không lo tràn (xem số đo).</li>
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
          maxHeight="36rem"
        />
        <Callout>
          <p>
            Ứng dụng hay gặp: tính một số theo modulo hợp số <M>{'m = p_1^{e_1} \\cdots p_t^{e_t}'}</M> bằng cách tính riêng theo từng <M>{'p_i^{e_i}'}</M> rồi ghép lại bằng định lý
            thặng dư Trung Hoa.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng tích các modulo thay cho BCNN"
          why={<p>Chỉ đúng khi các modulo nguyên tố cùng nhau. Với 4 và 6, tập nghiệm lặp lại sau 12, không phải 24; dùng 24 sẽ cho nghiệm không nhỏ nhất và tràn số nhanh hơn.</p>}
          wrong={'M = M * mi;'}
          right={'M = M / g * mi;  // g = gcd(M, mi)'}
        />
        <Mistake
          title="2. Quên kiểm tra điều kiện có nghiệm"
          why={<p>Khi g không chia hết r_i − R, công thức vẫn cho ra một số t nhưng x không thỏa phương trình mới.</p>}
          wrong={'long long t = (d / g) * inv % m2;'}
          right={'if (d % g != 0) return false;\nlong long t = (d / g) * inv % m2;'}
        />
        <Mistake
          title="3. Tràn số khi tính R + M·t"
          why={<p>M gần 10^18 và t gần 10^9: tích tới 10^27.</p>}
          wrong={'long long x = M * t + r;'}
          right={'__int128 x = (__int128)M * t + r;\nM = M / g * mi;\nr = (long long)(x % M);'}
        />
        <Mistake
          title="4. Hệ số Bézout âm"
          why={<p>Euclid mở rộng có thể trả về p âm. Trong C++, p % m2 khi p âm cũng âm; phải đưa về [0, m2) trước khi nhân.</p>}
          wrong={'long long t = (d / g) * (p % m2) % m2;'}
          right={'long long t = (d / g) * ((p % m2 + m2) % m2) % m2;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Chia cho a dư b, chia cho c dư d, …": hệ đồng dư.</li>
            <li>Các sự kiện lặp lại theo chu kỳ khác nhau, hỏi lần đầu chúng trùng nhau: hệ đồng dư với số dư là pha của từng chu kỳ.</li>
            <li>Cần kết quả modulo một hợp số (ví dụ 10^6 hoặc 2^k · 3^j): tính theo từng lũy thừa nguyên tố rồi ghép.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Ba chiếc đèn',
              level: 'dễ',
              statement: <p>Ba chiếc đèn nhấp nháy với chu kỳ a, b, c giây, lần đầu ở giây p, q, r (p &lt; a, q &lt; b, r &lt; c). Hỏi lần đầu cả ba cùng sáng ở giây nào? (a, b, c ≤ 10^6)</p>,
              hints: [<>Đèn thứ nhất sáng ở các giây x ≡ p (mod a).</>],
              solution: <p>Giải hệ x ≡ p (mod a), x ≡ q (mod b), x ≡ r (mod c). Nếu vô nghiệm thì ba đèn không bao giờ cùng sáng.</p>,
            },
            {
              title: 'Ghép số dư theo 8 và 125',
              level: 'trung bình',
              statement: <p>Một số x có 0 ≤ x &lt; 1000. Biết x mod 8 = a và x mod 125 = b. Tìm x.</p>,
              hints: [<>gcd(8, 125) = 1.</>],
              solution: <p>Hệ hai phương trình với modulo nguyên tố cùng nhau: luôn có nghiệm duy nhất modulo 1000.</p>,
            },
            {
              title: 'Hệ có hệ số',
              level: 'khó',
              statement: <p>Giải hệ a_i · x ≡ b_i (mod m_i), i = 1..k (k ≤ 10, m_i ≤ 10^9).</p>,
              hints: [<>Đưa từng phương trình về dạng x ≡ r (mod m'): chia cho gcd(a_i, m_i) như trong bước gộp.</>],
              solution: <p>Với g = gcd(a_i, m_i): vô nghiệm nếu g ∤ b_i; ngược lại x ≡ (b_i/g)·(a_i/g)^(−1) (mod m_i/g). Sau đó gộp như bài chính.</p>,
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
