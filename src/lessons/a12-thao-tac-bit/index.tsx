import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';

const OPS_TABLE: [string, string, string][] = [
  ['and a b', 'a & b', 'AND từng bit'],
  ['or a b', 'a | b', 'OR từng bit'],
  ['xor a b', 'a ^ b', 'XOR từng bit'],
  ['shl a k', 'a << k', 'dịch trái k bit'],
  ['shr a k', 'a >> k', 'dịch phải k bit'],
  ['cnt a', '', 'số bit 1 của a'],
  ['low a', '', 'giá trị bit 1 thấp nhất của a (0 nếu a = 0)'],
  ['get a k', '', 'bit thứ k của a (0 hoặc 1)'],
  ['set a k', '', 'a sau khi bật bit k'],
  ['clr a k', '', 'a sau khi tắt bit k'],
  ['flip a k', '', 'a sau khi đảo bit k'],
];

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Phép toán bit" file={meta.problemFile}>
          <p>
            Cho <M>{'q'}</M> yêu cầu, mỗi yêu cầu là một trong các dạng dưới đây (bit được đánh số từ 0 ở hàng đơn vị). In kết quả của từng yêu cầu.
          </p>
          <div className="overflow-x-auto">
            <table className="text-sm my-2">
              <tbody>
                {OPS_TABLE.map(([form, expr, what]) => (
                  <tr key={form}>
                    <td className="pr-4 font-mono whitespace-nowrap">{form}</td>
                    <td>
                      {what}
                      {expr && (
                        <>
                          {' '}
                          (<code>{expr}</code>)
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'q'}</M>; mỗi dòng sau là một yêu cầu.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'q \\le 2 \\cdot 10^5'}</M>; <M>{'0 \\le a, b < 2^{60}'}</M>; <M>{'0 \\le k \\le 59'}</M>, riêng <code>shl</code> có <M>{'0 \\le k \\le 62'}</M> và{' '}
            <M>{'a \\cdot 2^k < 2^{62}'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Máy tính lưu số nguyên ở dạng nhị phân (bài A2): <M>{'a = \\sum_i a_i 2^i'}</M> với <M>{'a_i \\in \\{0, 1\\}'}</M>. Một biến <code>long long</code> là 64 bit, và CPU làm phép
            AND, OR, XOR, dịch bit trên cả 64 bit trong một lệnh.
          </p>
          <p>
            Cách ngây thơ để lấy bit thứ <M>{'k'}</M>: đổi số sang xâu nhị phân bằng cách chia 2 liên tục (60 phép chia), hoặc tính <M>{'\\lfloor a / 2^k \\rfloor \\bmod 2'}</M>. Toán tử
            bit làm điều đó trong một lệnh:
          </p>
          <MB>{'\\text{bit } k \\text{ của } a = (a \\gg k)\\ \\&\\ 1, \\qquad a \\ll k = a \\cdot 2^k, \\qquad a \\gg k = \\lfloor a / 2^k \\rfloor'}</MB>
          <p>
            Xem một số 60 bit là một <b>tập con</b> của <M>{'\\{0, 1, \\dots, 59\\}'}</M> (bit <M>{'i'}</M> bằng 1 khi <M>{'i'}</M> thuộc tập): AND là giao, OR là hợp, XOR là hiệu đối
            xứng, bật/tắt bit <M>{'k'}</M> là thêm/bớt phần tử <M>{'k'}</M>. Đây là nền cho duyệt tập con (bài C3) và quy hoạch động bitmask (bài E12).
          </p>
          <p>Hai mẹo hay dùng:</p>
          <ul>
            <li>
              <code>x &amp; (x - 1)</code> tắt bit 1 thấp nhất của <M>{'x'}</M>. Lặp đến khi <M>{'x = 0'}</M> thì số vòng là số bit 1.
            </li>
            <li>
              <code>x &amp; -x</code> giữ lại đúng bit 1 thấp nhất (máy tính biểu diễn <M>{'-x'}</M> bằng bù hai, <M>{'-x = \\mathord{\\sim} x + 1'}</M>).
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Mỗi hàng là một số ở dạng nhị phân, bit 0 ở bên phải, số thập phân ghi ở cuối hàng. Hàng dưới vạch kẻ là kết quả. Với AND, OR, XOR mô phỏng đi từng cột để thấy quy tắc; máy tính
          thực ra làm mọi cột cùng lúc.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Đếm bit 1 của 180 = 10110100₂ bằng mẹo x &amp; (x − 1) (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input="cnt 180" anchors={['cnt-xoa']} cols={['x', 'c']} caption="Giá trị x sau mỗi lần tắt bit 1 thấp nhất" />
        <p className="prose-ctq">180 → 176 → 160 → 128 → 0: bốn vòng, 180 có 4 bit 1.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Dịch bit.</b> <M>{'a \\ll k = \\sum_i a_i 2^{i+k} = a \\cdot 2^k'}</M>. Dịch phải bỏ <M>{'k'}</M> bit thấp:{' '}
            <M>{'\\sum_{i \\ge k} a_i 2^{i-k} = \\lfloor a / 2^k \\rfloor'}</M> vì phần bị bỏ <M>{'\\sum_{i<k} a_i 2^i < 2^k'}</M>.
          </p>
          <p>
            <b>Mẹo x &amp; (x − 1).</b> Viết <M>{'x = P\\,1\\,0\\dots0'}</M> (<M>{'P'}</M> là phần bit cao, sau bit 1 thấp nhất có <M>{'t'}</M> bit 0). Khi trừ 1, phép mượn lan qua{' '}
            <M>{'t'}</M> bit 0: <M>{'x - 1 = P\\,0\\,1\\dots1'}</M>. AND hai số: phần <M>{'P'}</M> giữ nguyên, các bit còn lại thành 0. Mỗi vòng bớt đúng một bit 1, nên số vòng bằng số
            bit 1.
          </p>
          <p>
            <b>Mẹo x &amp; −x.</b> <M>{'\\mathord{\\sim}x = \\bar P\\,0\\,1\\dots1'}</M>, cộng 1 được <M>{'-x = \\bar P\\,1\\,0\\dots0'}</M>. AND với <M>{'x = P\\,1\\,0\\dots0'}</M>:{' '}
            <M>{'P \\,\\&\\, \\bar P = 0'}</M>, chỉ còn bit 1 thấp nhất.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi phép AND, OR, XOR, dịch, bật/tắt/đảo/lấy bit: <M>{'O(1)'}</M>, một lệnh máy. Đếm bit bằng mẹo trên: <M>{'O(\\text{số bit 1}) \\le 60'}</M>. Cả bài{' '}
            <M>{'O(q \\cdot 60)'}</M> trong trường hợp xấu nhất, bộ nhớ <M>{'O(1)'}</M> ngoài dữ liệu.
          </p>
          <ul>
            <li>
              C++: có sẵn <code>__builtin_popcountll</code>, <code>__builtin_ctzll</code> (số bit 0 cuối), <code>__builtin_clzll</code> (số bit 0 đầu), là một lệnh máy.
            </li>
            <li>
              Python: số nguyên không giới hạn bit nên không lo tràn khi dịch trái. Đếm bit dùng <code>bin(x).count("1")</code> hoặc <code>x.bit_count()</code> (từ Python 3.10) nhanh hơn
              vòng lặp tay.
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
            Thứ tự ưu tiên: trong C++, <code>&amp; ^ |</code> <b>thấp hơn</b> <code>== !=</code>; trong Python thì ngược lại, chúng cao hơn phép so sánh. Hai ngôn ngữ khác nhau nên
            khi trộn toán tử bit với so sánh, luôn đặt ngoặc.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dịch 1 kiểu int quá 31 bit"
          why={<p>Hằng 1 có kiểu int 32 bit. 1 &lt;&lt; 40 là hành vi không xác định, thường cho 256 hoặc 0.</p>}
          wrong={'long long mask = 1 << k;'}
          right={'long long mask = 1LL << k;'}
        />
        <Mistake
          title="2. Thiếu ngoặc khi so sánh"
          why={<p>x &amp; 1 == 0 được hiểu là x &amp; (1 == 0) = x &amp; 0 = 0, luôn sai.</p>}
          wrong={'if (x & 1 == 0) cout << "chẵn";'}
          right={'if ((x & 1) == 0) cout << "chẵn";'}
        />
        <Mistake
          title="3. Dùng ^ làm lũy thừa"
          why={<p>Trong C++ và Python, ^ là XOR. 2 ^ 10 bằng 8, không phải 1024.</p>}
          wrong={'long long p = 2 ^ 10;'}
          right={'long long p = 1LL << 10;  // hoặc pow / lũy thừa nhanh'}
          lang="cpp"
        />
        <Mistake
          title="4. Dịch số âm hoặc dịch quá độ rộng"
          why={<p>Dịch trái số âm và dịch một lượng ≥ 64 đều là hành vi không xác định trong C++. Với dữ liệu có thể âm, đổi sang unsigned long long trước.</p>}
          wrong={'long long x = -5;\nlong long y = x << 3;\nlong long z = 1LL << 64;'}
          right={'unsigned long long ux = (unsigned long long)x;\nunsigned long long uy = ux << 3;\n// k < 64'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Tập nhỏ (n ≤ 20–25 phần tử): biểu diễn tập con bằng một số, duyệt mọi mặt nạ từ 0 đến 2^n − 1.</li>
            <li>Đề có từ "XOR": tính chất x ^ x = 0, mảng XOR tiền tố (làm như mảng cộng dồn ở bài B9).</li>
            <li>Đếm số bit 1, kiểm tra lũy thừa của 2, tìm bit thấp nhất: dùng các mẹo trên.</li>
            <li>Nhân, chia cho 2^k: dịch bit (bài A9 duyệt bit của số mũ).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Số xuất hiện lẻ lần',
              level: 'dễ',
              statement: <p>Cho n ≤ 10^6 số. Mọi số xuất hiện chẵn lần trừ đúng một số. Tìm số đó, bộ nhớ O(1).</p>,
              hints: [<>x ^ x = 0 và XOR có tính giao hoán, kết hợp.</>],
              solution: <p>XOR tất cả các số. Các số xuất hiện chẵn lần triệt tiêu.</p>,
            },
            {
              title: 'Tổng các tập con',
              level: 'dễ',
              statement: <p>Cho n ≤ 20 số. In tổng của mọi tập con (2^n tổng), theo thứ tự mặt nạ từ 0 đến 2^n − 1.</p>,
              hints: [<>Mặt nạ m chứa phần tử i khi (m &gt;&gt; i) &amp; 1.</>],
              solution: <p>Với mỗi m, cộng a[i] cho các i có bit i bật: O(2^n · n) ≈ 2·10^7. Nhanh hơn: sum[m] = sum[m &amp; (m − 1)] + a[ctz(m)], O(2^n).</p>,
            },
            {
              title: 'Hai số xuất hiện một lần',
              level: 'trung bình',
              statement: <p>Cho n ≤ 10^6 số, mọi số xuất hiện đúng hai lần trừ hai số khác nhau xuất hiện một lần. Tìm hai số đó, bộ nhớ O(1).</p>,
              hints: [<>XOR tất cả được x ^ y ≠ 0.</>, <>Chọn một bit bật của x ^ y, ví dụ bit thấp nhất. x và y khác nhau ở bit đó.</>],
              solution: <p>s = XOR tất cả, low = s &amp; −s. Chia các số thành hai nhóm theo bit low, XOR từng nhóm cho ra x và y.</p>,
            },
            {
              title: 'XOR lớn nhất của một cặp',
              level: 'khó',
              statement: <p>Cho n ≤ 10^5 số nhỏ hơn 2^30. Tìm max a_i ^ a_j.</p>,
              hints: [<>Xây đáp án từ bit cao xuống: thử đặt bit hiện tại bằng 1.</>, <>Bit cao quyết định hơn mọi bit thấp cộng lại.</>],
              solution: (
                <p>
                  Tham lam từ bit 29 xuống: giữ tập tiền tố (các bit cao) của mọi số trong một set; kiểm tra có cặp tiền tố p, q với p ^ q bằng đáp án dự tính. O(30 · n log n), hoặc dùng cây
                  trie nhị phân O(30 · n).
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
