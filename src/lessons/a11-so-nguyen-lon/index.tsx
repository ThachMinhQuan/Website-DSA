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
        <Problem name="Số lớn" file={meta.problemFile}>
          <p>
            Cho <M>{'q'}</M> phép tính, mỗi phép có dạng <code>A op B</code> với <M>{'A, B'}</M> là số nguyên không âm viết không có chữ số 0 thừa ở đầu, <code>op</code> là một trong{' '}
            <code>+ - * /</code>. Với <code>+ - *</code> in kết quả (có thể âm với phép trừ). Với <code>/</code> in thương và số dư của phép chia nguyên.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'q'}</M>; <M>{'q'}</M> dòng sau, mỗi dòng một phép tính, các phần cách nhau bởi dấu cách.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng.
          </p>
          <p>
            <b>Ràng buộc:</b> tổng số chữ số của mọi số trong dữ liệu không quá <M>{'10^6'}</M>; với phép nhân, tổng các tích (số chữ số của A) · (số chữ số của B) không quá{' '}
            <M>{'10^6'}</M>; với phép chia, <M>{'1 \\le B \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <code>long long</code> chỉ chứa được số tới khoảng <M>{'9{,}2 \\cdot 10^{18}'}</M>, tức 19 chữ số. Số có hàng nghìn chữ số phải lưu thành xâu (hoặc mảng) chữ số, và tự làm
            phép tính như cách các em đặt tính trên giấy.
          </p>
          <p>
            Với số có <M>{'n'}</M> chữ số <M>{'a_{n-1} \\dots a_1 a_0'}</M> (chỉ số 0 là hàng đơn vị):
          </p>
          <MB>{'A = \\sum_{k=0}^{n-1} a_k \\cdot 10^k'}</MB>
          <ul>
            <li>
              <b>Cộng:</b> cột <M>{'k'}</M> có <M>{'s = a_k + b_k + \\text{nhớ}'}</M>; ghi <M>{'s \\bmod 10'}</M>, nhớ <M>{'\\lfloor s/10 \\rfloor'}</M> sang cột <M>{'k+1'}</M>.
            </li>
            <li>
              <b>Trừ</b> (số lớn trừ số bé): <M>{'d = a_k - b_k - \\text{mượn}'}</M>; nếu <M>{'d < 0'}</M> thì cộng 10 và mượn 1 ở cột bên trái. Nếu <M>{'A < B'}</M> thì tính{' '}
              <M>{'-(B - A)'}</M>.
            </li>
            <li>
              <b>Nhân:</b> <M>{'a_i 10^i \\cdot b_j 10^j = a_i b_j 10^{i+j}'}</M>, nên cộng dồn <M>{'a_i b_j'}</M> vào ô <M>{'c_{i+j}'}</M>, cuối cùng xử lý nhớ một lượt.
            </li>
            <li>
              <b>Chia cho số nhỏ</b> <M>{'B'}</M>: đi từ chữ số cao nhất, <M>{'r \\leftarrow 10r + a_k'}</M>, chữ số thương là <M>{'\\lfloor r/B \\rfloor'}</M>, rồi{' '}
              <M>{'r \\leftarrow r \\bmod B'}</M>.
            </li>
          </ul>
          <p>
            Cách ngây thơ như "cộng từng đơn vị" hay "trừ B nhiều lần để chia" chạy theo <b>giá trị</b> của số (tới <M>{'10^{1000}'}</M> bước). Đặt tính chạy theo <b>số chữ số</b>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Bảng đặt tính có cột 0 (hàng đơn vị) ở bên phải. Hàng trên cùng ghi nhớ (+1) hoặc mượn (−1) chuyển sang cột bên trái. Phép nhân có hàng <code>c[k]</code> cộng dồn trước khi xử
          lý nhớ; phép chia đi từ trái sang phải.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Cộng 4789 + 356 (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input="4789 + 356" anchors={['cong-nho']} cols={['k', 's', 'nhớ']} caption="Mỗi dòng là một cột, sau khi ghi chữ số và tính nhớ" />
        <p className="prose-ctq">Các chữ số ghi được từ phải sang: 5, 4, 1, 5, nên tổng là 5145.</p>
        <p className="prose-ctq mt-3">Chia 98765 cho 7:</p>
        <HandTrace def={sim} input="98765 / 7" anchors={['chia-du']} cols={['vị trí', 'r']} caption="Số dư sau mỗi chữ số được hạ xuống" />
        <p className="prose-ctq">Thương 14109, dư 2: 14109 · 7 + 2 = 98765.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Cộng.</b> Bất biến sau khi xử lý cột <M>{'k'}</M>: các chữ số đã ghi cộng với <M>{'\\text{nhớ} \\cdot 10^{k+1}'}</M> bằng tổng phần thấp{' '}
            <M>{'\\sum_{t \\le k} (a_t + b_t) 10^t'}</M>. Thêm cột <M>{'k+1'}</M>: <M>{'s = a_{k+1} + b_{k+1} + \\text{nhớ}'}</M>, mà <M>{'s \\cdot 10^{k+1} = (s \\bmod 10)10^{k+1} + \\lfloor s/10 \\rfloor 10^{k+2}'}</M>, nên bất biến giữ. Nhớ luôn là 0 hoặc 1 vì{' '}
            <M>{'s \\le 19'}</M>.
          </p>
          <p>
            <b>Trừ.</b> Tương tự với mượn: <M>{'d + 10 \\cdot \\text{mượn}'}</M> là chữ số ghi xuống, <M>{'-\\text{mượn} \\cdot 10^{k+1}'}</M> chuyển sang cột trái. Vì{' '}
            <M>{'A \\ge B'}</M>, sau cột cuối cùng không còn mượn.
          </p>
          <p>
            <b>Nhân.</b> <M>{'A \\cdot B = \\sum_i \\sum_j a_i b_j 10^{i+j} = \\sum_k c_k 10^k'}</M> với <M>{'c_k = \\sum_{i+j=k} a_i b_j'}</M>. Bước xử lý nhớ không đổi giá trị{' '}
            <M>{'\\sum c_k 10^k'}</M> (bớt <M>{'10t'}</M> ở ô <M>{'k'}</M>, thêm <M>{'t'}</M> ở ô <M>{'k+1'}</M>) và làm mọi ô thành chữ số.
          </p>
          <p>
            <b>Chia.</b> Gọi <M>{'P'}</M> là số tạo bởi các chữ số đã hạ. Bất biến: <M>{'P = Q \\cdot B + r'}</M> với <M>{'0 \\le r < B'}</M>. Hạ thêm chữ số <M>{'d'}</M>:{' '}
            <M>{'10P + d = 10Q \\cdot B + (10r + d)'}</M>, và <M>{'10r + d < 10B'}</M> nên chữ số thương mới <M>{'\\lfloor (10r+d)/B \\rfloor'}</M> nằm trong 0..9.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Cộng, trừ: <M>{'O(\\max(n, m))'}</M>. Chia cho số nhỏ: <M>{'O(n)'}</M>. Nhân: <M>{'O(n \\cdot m)'}</M>; hai số <M>{'10^4'}</M> chữ số là <M>{'10^8'}</M> phép nhân, đã sát giới
            hạn. Bộ nhớ <M>{'O(n + m)'}</M>.
          </p>
          <ul>
            <li>C++: bộ lớn nhất gồm khoảng 10^6 chữ số và 10^6 tích chữ số, chạy rất nhanh.</li>
            <li>
              Python: vòng lặp trên từng chữ số chậm hơn C++ nhiều lần (xem số đo). Khi đi thi bằng Python, dùng luôn <code>int</code> có sẵn (số nguyên Python không giới hạn độ lớn, nhân
              bằng Karatsuba).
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
          maxHeight="36rem"
        />
        <Callout>
          <p>
            Python từ bản 3.11 giới hạn đổi xâu thành <code>int</code> ở 4300 chữ số để chống tấn công từ chối dịch vụ. Với số dài hơn, gọi <code>sys.set_int_max_str_digits(0)</code> ở đầu
            chương trình.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên nhớ ở cột cuối"
          why={<p>Vòng lặp chỉ chạy đến hết chữ số của số dài hơn thì 999 + 1 cho 000 (hoặc 0) thay vì 1000.</p>}
          wrong={'while (i >= 0 || j >= 0) { ... }'}
          right={'while (i >= 0 || j >= 0 || carry) { ... }'}
        />
        <Mistake
          title="2. So sánh số lớn như xâu"
          why={<p>"9" &gt; "10" theo thứ tự từ điển. Phải so độ dài trước.</p>}
          wrong={'if (a < b) swap(a, b);'}
          right={'bool lessThan(const string& a, const string& b) {\n    if (a.size() != b.size()) return a.size() < b.size();\n    return a < b;\n}'}
        />
        <Mistake
          title="3. Không bỏ chữ số 0 ở đầu"
          why={<p>1000 − 999 cho "0001"; 0 × 123 cho "000". Phải bỏ các số 0 ở đầu nhưng giữ lại một chữ số.</p>}
          wrong={'reverse(res.begin(), res.end());\nreturn res;'}
          right={"while (res.size() > 1 && res.back() == '0') res.pop_back();\nreverse(res.begin(), res.end());\nreturn res;"}
        />
        <Mistake
          title="4. Tràn số khi chia cho B lớn"
          why={<p>r &lt; B = 10^9, nhưng r · 10 + 9 có thể gần 10^10, vượt int.</p>}
          wrong={'int r = 0;\nfor (char ch : a) r = r * 10 + (ch - \'0\'), ...'}
          right={'long long r = 0;\nfor (char ch : a) r = r * 10 + (ch - \'0\'), ...'}
        />
        <Mistake
          title="5. Chèn vào đầu xâu ở mỗi bước"
          why={<p>res = char + res tạo xâu mới mỗi lần: O(n²) với n = 10^5 chữ số là 10^10 thao tác. Thêm vào cuối rồi đảo một lần.</p>}
          wrong={"res = char('0' + s % 10) + res;"}
          right={"res.push_back('0' + s % 10);\n// ... sau vòng lặp:\nreverse(res.begin(), res.end());"}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Kết quả vượt 10^18 và đề yêu cầu in chính xác (không lấy modulo): giai thừa, Fibonacci thứ n lớn, lũy thừa 2^n.</li>
            <li>Dữ liệu vào là số có hàng trăm, hàng nghìn chữ số.</li>
            <li>Đề chỉ hỏi số dư của số lớn cho một số nhỏ: không cần lưu thương, chỉ cần vòng r = (r·10 + d) mod B.</li>
            <li>Đề hỏi kết quả modulo một số: dùng modulo (bài A9, A13) thay vì số lớn.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chia hết cho 9 và 11',
              level: 'dễ',
              statement: <p>Cho số A có tới 10^6 chữ số. A có chia hết cho 9 không, cho 11 không?</p>,
              hints: [<>Chỉ cần số dư, áp vòng chia số nhỏ mà không lưu thương.</>, <>Cũng có thể dùng tổng chữ số (với 9) và tổng đan dấu (với 11).</>],
              solution: <p>r = 0; với mỗi chữ số d: r = (r·10 + d) mod B. A chia hết cho B khi r = 0. O(n).</p>,
            },
            {
              title: 'Giai thừa chính xác',
              level: 'trung bình',
              statement: <p>Cho n ≤ 3000. In chính xác n! (khoảng 9 131 chữ số với n = 3000).</p>,
              hints: [<>Nhân số lớn với số nhỏ k ≤ 3000: mỗi chữ số nhân với k cộng nhớ, nhớ có thể lớn hơn 9.</>, <>Lưu mảng chữ số ngược để thêm chữ số mới ở cuối.</>],
              solution: (
                <p>
                  Mảng d (hàng đơn vị ở d[0]) bắt đầu là [1]. Với k = 2..n: carry = 0, với mỗi i: x = d[i]·k + carry, d[i] = x mod 10, carry = x / 10; còn carry thì đẩy thêm chữ số. Tổng
                  O(n · số chữ số) ≈ 3000 · 9131 ≈ 2,7·10^7. Lưu mỗi ô 9 chữ số (cơ số 10^9) nhanh gấp 9 lần.
                </p>
              ),
            },
            {
              title: 'Fibonacci thứ 5000',
              level: 'trung bình',
              statement: <p>In chính xác số Fibonacci F(n) với n ≤ 5000.</p>,
              hints: [<>Chỉ cần phép cộng số lớn và hai biến xoay vòng.</>],
              solution: <p>F(n) có khoảng 0,209·n chữ số. n lần cộng, mỗi lần O(n): tổng O(n²) ≈ 5·10^6 thao tác chữ số.</p>,
            },
            {
              title: 'Chia hai số lớn',
              level: 'khó',
              statement: <p>Cho A, B có tới 1000 chữ số. In thương và số dư của A chia B.</p>,
              hints: [<>Vẫn chia từ trái sang phải, nhưng r giờ là số lớn và chữ số thương không tính được bằng một phép chia.</>, <>Chữ số thương chỉ từ 0 đến 9: thử trừ B khỏi r tối đa 9 lần.</>],
              solution: (
                <p>
                  Hạ từng chữ số: r = r·10 + d (số lớn). Đếm số lần trừ được B khỏi r (≤ 9 lần, mỗi lần so sánh và trừ O(m)). Tổng O(n · 10 · m) ≈ 10^7 với n = m = 1000.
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
