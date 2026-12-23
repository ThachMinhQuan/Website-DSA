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
        <Problem name="Catalan và chia kẹo" file={meta.problemFile}>
          <p>Có hai loại truy vấn, kết quả lấy dư cho 10^9 + 7:</p>
          <ul>
            <li>
              <code>cat n</code>: số dãy ngoặc đúng gồm <M>{'n'}</M> cặp ngoặc tròn (mỗi tiền tố có số "(" không ít hơn số ")", cả dãy có bằng nhau).
            </li>
            <li>
              <code>keo n k</code>: số cách chia <M>{'n'}</M> viên kẹo giống nhau cho <M>{'k'}</M> em, mỗi em nhận từ 0 viên trở lên (hai cách khác nhau khi có em nhận số kẹo khác).
            </li>
          </ul>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'q'}</M>; mỗi dòng sau là một truy vấn.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'q \\le 2 \\cdot 10^5'}</M>; <M>{'0 \\le n \\le 10^6'}</M>; <M>{'1 \\le k \\le 10^6'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <b>Catalan.</b> Thử mọi dãy độ dài <M>{'2n'}</M> tốn <M>{'2^{2n}'}</M>. Quan sát cấu trúc: ngoặc "(" đầu tiên đóng ở một vị trí nào đó, chia dãy thành <code>( A ) B</code>{' '}
            với <M>{'A'}</M>, <M>{'B'}</M> cũng là dãy ngoặc đúng. Nếu <M>{'A'}</M> có <M>{'i'}</M> cặp thì <M>{'B'}</M> có <M>{'n-1-i'}</M> cặp:
          </p>
          <MB>{'\\mathrm{cat}_0 = 1, \\qquad \\mathrm{cat}_n = \\sum_{i=0}^{n-1} \\mathrm{cat}_i \\cdot \\mathrm{cat}_{n-1-i}'}</MB>
          <p>
            Quy hoạch động này tốn <M>{'O(n^2)'}</M>, quá chậm với <M>{'n = 10^6'}</M>. Công thức đóng:
          </p>
          <MB>{'\\mathrm{cat}_n = \\binom{2n}{n} - \\binom{2n}{n+1} = \\frac{1}{n+1}\\binom{2n}{n}'}</MB>
          <p>
            <b>Chia kẹo</b> (stars and bars): xếp <M>{'n'}</M> viên kẹo thành hàng và chen <M>{'k-1'}</M> vạch ngăn, em thứ <M>{'j'}</M> nhận số kẹo giữa vạch <M>{'j-1'}</M> và vạch{' '}
            <M>{'j'}</M>. Ví dụ <code>★★|★||★★</code> là (2, 1, 0, 2). Mỗi cách chia ứng với đúng một cách chọn vị trí cho <M>{'k-1'}</M> vạch trong <M>{'n+k-1'}</M> chỗ:
          </p>
          <MB>{'\\text{số cách} = \\binom{n+k-1}{k-1}'}</MB>
          <p>Cả hai công thức tính trong O(1) nhờ bảng giai thừa và nghịch đảo của bài A13.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Mô phỏng chạy hai quy hoạch động để thấy công thức từ đâu ra. Với <code>cat n</code>: mỗi bước ghép A có i cặp với B có n − 1 − i cặp, kèm đường núi của một dãy ví dụ. Với{' '}
          <code>keo n k</code>: bảng f, mỗi ô là tổng ô trên (em cuối nhận 0 viên) và ô trái (em cuối nhận ít nhất 1 viên).
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Chia 5 viên cho 3 em (sinh từ mô phỏng, hàng 3 em):</p>
        <HandTrace def={sim} input="keo 5 3" anchors={['k-cong']} cols={['j', 's', 'f[j][s]']} caption="Các ô f[j][s] theo thứ tự được tính" />
        <p className="prose-ctq">f[3][5] = 21 = C(7, 2). Kiểm tra bằng công thức: 7 chỗ, chọn 2 chỗ đặt vạch.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đường đi trên lưới.</b> Dãy ngoặc ứng với đường đi từ <M>{'(0, 0)'}</M>: "(" đi chéo lên, ")" đi chéo xuống. Dãy đúng khi đường không bao giờ xuống dưới trục hoành và kết thúc
            ở độ cao 0. Có <M>{'\\binom{2n}{n}'}</M> đường kết thúc ở độ cao 0.
          </p>
          <p>
            <b>Phép phản xạ.</b> Một đường xấu chạm độ cao −1 lần đầu ở bước <M>{'t'}</M>. Lật phần đường sau bước <M>{'t'}</M> qua đường thẳng độ cao −1: đường mới kết thúc ở độ cao{' '}
            <M>{'-2'}</M>, tức có <M>{'n+1'}</M> ký tự ")" và <M>{'n-1'}</M> ký tự "(". Phép lật này là song ánh giữa đường xấu và mọi đường kết thúc ở −2 (mỗi đường như thế đều chạm
            −1, lật lại phần sau lần chạm đầu). Vậy số đường xấu là <M>{'\\binom{2n}{n+1}'}</M>, và
          </p>
          <MB>{'\\binom{2n}{n} - \\binom{2n}{n+1} = \\binom{2n}{n}\\left(1 - \\frac{n}{n+1}\\right) = \\frac{1}{n+1}\\binom{2n}{n}'}</MB>
          <p>
            <b>Chia kẹo.</b> Ánh xạ "cách chia ↦ xâu sao và vạch" là song ánh: từ xâu đọc ngược lại được số kẹo mỗi em. Xâu có <M>{'n+k-1'}</M> ký tự, trong đó <M>{'k-1'}</M> vạch.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Chuẩn bị bảng đến <M>{'N = \\max(2n + 1, n + k - 1) \\le 2 \\cdot 10^6'}</M>: <M>{'O(N + \\log p)'}</M>. Mỗi truy vấn O(1). Bộ nhớ <M>{'O(N)'}</M>: hai mảng{' '}
            <M>{'2 \\cdot 10^6'}</M> số <code>long long</code> là 32 MB.
          </p>
          <ul>
            <li>C++: rất nhanh.</li>
            <li>Python: hai vòng 2·10^6 bước để dựng bảng là phần tốn nhất (xem số đo).</li>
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
            Dãy Catalan 1, 1, 2, 5, 14, 42, 132, … còn đếm: số cây nhị phân có n nút, số cách chia đa giác lồi n + 2 đỉnh thành tam giác, số cách đặt ngoặc cho tích n + 1 thừa số. Gặp dãy này
            khi chạy tay vài giá trị nhỏ là dấu hiệu nên dùng công thức.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Bảng giai thừa không đủ lớn"
          why={<p>cat n cần C(2n, n), tức fact[2n]; còn nghịch đảo của n + 1 cần inv[n + 1]. Chỉ chuẩn bị đến n thì đọc ngoài mảng.</p>}
          wrong={'prepare(maxN);'}
          right={'prepare(max(2 * maxN + 1, maxN + maxK - 1));'}
        />
        <Mistake
          title="2. Chia cho n + 1 bằng phép chia nguyên"
          why={<p>C(2n, n) đã lấy dư, không còn chia hết cho n + 1. Phải nhân với nghịch đảo.</p>}
          wrong={'long long cat = C(2 * n, n) / (n + 1);'}
          right={'long long cat = C(2 * n, n) * power(n + 1, MOD - 2) % MOD;'}
        />
        <Mistake
          title="3. Nhầm điều kiện mỗi em ít nhất một viên"
          why={<p>Nếu mỗi em phải có ít nhất một viên, phát trước k viên rồi chia n − k viên còn lại tự do: C(n − 1, k − 1) (và bằng 0 khi n &lt; k). Dùng C(n + k − 1, k − 1) là sai.</p>}
          wrong={'long long ways = C(n + k - 1, k - 1);  // mỗi em >= 1 viên'}
          right={'long long ways = n < k ? 0 : C(n - 1, k - 1);  // mỗi em >= 1 viên'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Dãy ngoặc đúng, đường đi không vượt đường chéo, cây nhị phân, chia đa giác: số Catalan.</li>
            <li>Đếm nghiệm nguyên không âm của x1 + … + xk = n, phân phối vật giống nhau vào hộp khác nhau: chia kẹo.</li>
            <li>Có cận dưới cho từng xi (xi ≥ li): trừ trước li rồi chia kẹo. Có cận trên: kết hợp bao hàm loại trừ (bài A14).</li>
            <li>Quy hoạch động cho ra dãy 1, 1, 2, 5, 14, …: thử công thức Catalan.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Cây nhị phân',
              level: 'dễ',
              statement: <p>Có bao nhiêu cây nhị phân khác nhau (phân biệt con trái, con phải) có n nút? (n ≤ 10^6, mod 10^9 + 7)</p>,
              hints: [<>Chọn gốc, cây con trái có i nút, cây con phải có n − 1 − i nút.</>],
              solution: <p>Cùng công thức truy hồi với dãy ngoặc: đáp án cat_n.</p>,
            },
            {
              title: 'Chia kẹo có cận trên',
              level: 'trung bình',
              statement: <p>Chia n viên kẹo cho k em, mỗi em nhận không quá m viên. (n, k, m ≤ 10^5)</p>,
              hints: [<>A_i là tập cách chia mà em i nhận ≥ m + 1 viên.</>, <>Giao của j tập: phát trước j(m + 1) viên.</>],
              solution: <p>Σ_{'{'}j ≥ 0{'}'} (−1)^j C(k, j) C(n − j(m + 1) + k − 1, k − 1), dừng khi n − j(m + 1) &lt; 0. O(k) với bảng giai thừa.</p>,
            },
            {
              title: 'Dãy ngoặc có tiền tố cho trước',
              level: 'khó',
              statement: <p>Cho xâu ngoặc s (độ dài ≤ 10^6). Đếm số dãy ngoặc đúng độ dài 2n có tiền tố là s.</p>,
              hints: [<>Sau s, đường đang ở độ cao h (nếu có lúc âm thì đáp án 0). Cần đi thêm L = 2n − |s| bước, từ h về 0, không xuống dưới 0.</>, <>Dùng phép phản xạ như phần chứng minh.</>],
              solution: <p>Số đường từ độ cao h về 0 trong L bước là C(L, (L + h)/2); trừ đường chạm −1 (phản xạ: từ h về −2) là C(L, (L + h)/2 + 1). Đáp án hiệu hai số, bằng 0 nếu L + h lẻ.</p>,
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
