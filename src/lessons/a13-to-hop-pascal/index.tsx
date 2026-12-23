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
        <Problem name="Tổ hợp" file={meta.problemFile}>
          <p>
            Cho <M>{'q'}</M> cặp số <M>{'(n, k)'}</M>. Với mỗi cặp, in số chỉnh hợp <M>{'A(n, k)'}</M> (số cách chọn <M>{'k'}</M> phần tử có thứ tự từ <M>{'n'}</M> phần tử) và số tổ
            hợp <M>{'C(n, k)'}</M> (chọn không kể thứ tự), cùng lấy dư cho <M>{'p = 10^9 + 7'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'q'}</M>; <M>{'q'}</M> dòng sau, mỗi dòng hai số <M>{'n\\ k'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng, mỗi dòng hai số <M>{'A(n, k) \\bmod p'}</M> và <M>{'C(n, k) \\bmod p'}</M>.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le q \\le 2 \\cdot 10^5'}</M>; <M>{'0 \\le k \\le n \\le 10^6'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <b>Hoán vị, chỉnh hợp, tổ hợp.</b> Xếp <M>{'n'}</M> phần tử thành hàng có <M>{'n!'}</M> cách (hoán vị). Chọn <M>{'k'}</M> phần tử và xếp thứ tự: chỗ đầu có <M>{'n'}</M> cách,
            chỗ hai <M>{'n-1'}</M> cách, …:
          </p>
          <MB>{'A(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}, \\qquad C(n, k) = \\frac{A(n, k)}{k!} = \\frac{n!}{k!\\,(n-k)!}'}</MB>
          <p>
            Chia cho <M>{'k!'}</M> vì mỗi nhóm <M>{'k'}</M> phần tử được đếm <M>{'k!'}</M> lần trong <M>{'A(n, k)'}</M> (một lần cho mỗi thứ tự).
          </p>
          <p>
            <b>Cách 1: tam giác Pascal.</b> Xét phần tử cuối cùng: hoặc được chọn (còn chọn <M>{'k-1'}</M> từ <M>{'n-1'}</M>), hoặc không (chọn <M>{'k'}</M> từ <M>{'n-1'}</M>):
          </p>
          <MB>{'C(n, k) = C(n-1, k-1) + C(n-1, k), \\qquad C(n, 0) = C(n, n) = 1'}</MB>
          <p>
            Chỉ cần phép cộng, nhưng bảng có cỡ <M>{'n^2/2'}</M> ô: với <M>{'n = 10^6'}</M> là <M>{'5 \\cdot 10^{11}'}</M> ô, không thể.
          </p>
          <p>
            <b>Cách 2: giai thừa modulo.</b> Tính <M>{'i! \\bmod p'}</M> cho mọi <M>{'i \\le N'}</M>. Phép chia không làm trực tiếp được sau khi lấy dư, nên thay "chia cho{' '}
            <M>{'x'}</M>" bằng "nhân với nghịch đảo <M>{'x^{-1}'}</M>", số thỏa <M>{'x \\cdot x^{-1} \\equiv 1 \\pmod p'}</M> (bài A8). Vì <M>{'p'}</M> nguyên tố, theo định lý Fermat
            nhỏ <M>{'x^{-1} \\equiv x^{p-2}'}</M>, tính bằng lũy thừa nhanh (bài A9). Mẹo: chỉ tính nghịch đảo của <M>{'N!'}</M>, rồi lùi dần:
          </p>
          <MB>{'\\frac{1}{(i-1)!} = i \\cdot \\frac{1}{i!}'}</MB>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Chọn cách làm ở ô "Cách làm". Tam giác Pascal: mỗi ô mới là tổng hai ô phía trên (mũi tên). Giai thừa: cột trái nhân dồn từ trên xuống, cột giữa tính một lần ở hàng cuối rồi nhân
          lùi lên; cột phải kiểm tra tích bằng 1.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Tam giác Pascal đến hàng 5 (sinh từ mô phỏng, chỉ các ô bên trong):</p>
        <HandTrace def={sim} input="5 2" opts={{ mode: 'pascal' }} anchors={['p-cong']} cols={['i', 'j', 'C[i][j]']} caption="Mỗi ô bên trong là tổng hai ô phía trên" />
        <p className="prose-ctq">C(5, 2) = 10, nên A(5, 2) = 10 · 2! = 20.</p>
        <p className="prose-ctq mt-3">Nghịch đảo giai thừa với N = 5, nhân lùi từ inv[5]:</p>
        <HandTrace def={sim} input="5 2" opts={{ mode: 'fact' }} anchors={['f-nd', 'f-lui']} cols={['i', 'fact[i]', 'inv[i]']} caption="Chỉ một phép lũy thừa, sau đó toàn phép nhân" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Pascal.</b> Các tập con <M>{'k'}</M> phần tử của <M>{'\\{1, \\dots, n\\}'}</M> chia thành hai nhóm rời nhau: chứa <M>{'n'}</M> (bỏ <M>{'n'}</M> đi được một tập{' '}
            <M>{'k-1'}</M> phần tử của <M>{'\\{1, \\dots, n-1\\}'}</M>) và không chứa <M>{'n'}</M>. Mỗi nhóm ứng một-một với một số hạng của công thức. Lấy dư sau mỗi phép cộng không đổi
            kết quả modulo.
          </p>
          <p>
            <b>Nghịch đảo.</b> Với <M>{'p'}</M> nguyên tố và <M>{'p \\nmid x'}</M>, Fermat nhỏ cho <M>{'x^{p-1} \\equiv 1'}</M>, nên <M>{'x \\cdot x^{p-2} \\equiv 1'}</M>. Ở đây{' '}
            <M>{'N \\le 10^6 < p'}</M> nên <M>{'N!'}</M> không chứa thừa số <M>{'p'}</M>. Từ <M>{'\\mathrm{inv}[i] \\cdot i! \\equiv 1'}</M> suy ra{' '}
            <M>{'(\\mathrm{inv}[i] \\cdot i) \\cdot (i-1)! \\equiv 1'}</M>, tức <M>{'\\mathrm{inv}[i-1] = \\mathrm{inv}[i] \\cdot i'}</M>.
          </p>
          <p>
            <b>Công thức.</b> <M>{'C(n,k) \\cdot k!\\,(n-k)! = n!'}</M> là đẳng thức số nguyên, nên cũng đúng theo modulo; nhân hai vế với{' '}
            <M>{'\\mathrm{inv}[k] \\cdot \\mathrm{inv}[n-k]'}</M> ra công thức trong code.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <table className="text-sm my-2">
            <thead>
              <tr>
                <th className="text-left pr-4">Cách</th>
                <th className="text-left pr-4">Chuẩn bị</th>
                <th className="text-left pr-4">Mỗi truy vấn</th>
                <th className="text-left">Bộ nhớ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="pr-4">Tam giác Pascal</td>
                <td className="pr-4">
                  <M>{'O(N^2)'}</M>
                </td>
                <td className="pr-4">
                  <M>{'O(1)'}</M>
                </td>
                <td>
                  <M>{'O(N^2)'}</M>
                </td>
              </tr>
              <tr>
                <td className="pr-4">Giai thừa, nghịch đảo</td>
                <td className="pr-4">
                  <M>{'O(N + \\log p)'}</M>
                </td>
                <td className="pr-4">
                  <M>{'O(1)'}</M>
                </td>
                <td>
                  <M>{'O(N)'}</M>
                </td>
              </tr>
            </tbody>
          </table>
          <ul>
            <li>C++: N = 10^6 và 2·10^5 truy vấn chạy rất nhanh; phần lớn thời gian là đọc dữ liệu.</li>
            <li>Python: hai vòng chuẩn bị 10^6 bước là phần tốn nhất (xem số đo). Tính nghịch đảo riêng cho từng truy vấn bằng pow sẽ chậm hơn nhiều.</li>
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
            Hai mảng 10^6 phần tử <code>long long</code> tốn 16 MB, thoải mái với giới hạn 256 MB. Nếu đề cho nhiều bộ test với n khác nhau, chuẩn bị một lần đến n lớn nhất.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chia trực tiếp sau khi lấy dư"
          why={<p>fact[n] đã là số dư, không còn chia hết cho fact[k] · fact[n − k]. Kết quả sai hoàn toàn.</p>}
          wrong={'long long c = fact[n] / (fact[k] * fact[n - k]) % MOD;'}
          right={'long long c = fact[n] * inv[k] % MOD * inv[n - k] % MOD;'}
        />
        <Mistake
          title="2. Nhân ba số rồi mới lấy dư"
          why={<p>Mỗi thừa số có thể gần 10^9, tích ba số tới 10^27, tràn long long.</p>}
          wrong={'long long c = fact[n] * inv[k] * inv[n - k] % MOD;'}
          right={'long long c = fact[n] * inv[k] % MOD * inv[n - k] % MOD;'}
        />
        <Mistake
          title="3. Tính nghịch đảo cho từng truy vấn"
          why={<p>Mỗi lần pow tốn khoảng 30 vòng lặp, 2·10^5 truy vấn × 2 lần = 1,2·10^7 phép nhân modulo, chậm hơn không cần thiết. Tính một lần rồi nhân lùi.</p>}
          wrong={'for (int i = 0; i <= N; i++) inv[i] = power(fact[i], MOD - 2);'}
          right={'inv[N] = power(fact[N], MOD - 2);\nfor (int i = N; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;'}
        />
        <Mistake
          title="4. Dùng Fermat khi modulo không nguyên tố"
          why={<p>Với m = 10^9 hay m = 2^32, x^(m−2) không phải nghịch đảo, và nghịch đảo có thể không tồn tại. Dùng tam giác Pascal (n nhỏ) hoặc tách thừa số của m.</p>}
          wrong={'const long long M = 1000000000;\ninv[N] = power(fact[N], M - 2);'}
          right={'// m không nguyên tố, n nhỏ: chỉ dùng phép cộng\nC[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % M;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Số cách chọn", "số tập con có k phần tử", "số đường đi trên lưới chỉ sang phải và xuống": C(n, k).</li>
            <li>"Số cách xếp", "có thứ tự", "phân biệt vị trí": hoán vị, chỉnh hợp.</li>
            <li>Kết quả rất lớn, đề yêu cầu in modulo 10^9 + 7 hoặc 998244353 (đều nguyên tố): giai thừa và nghịch đảo.</li>
            <li>Modulo không nguyên tố hoặc cần cả bảng C nhỏ cho quy hoạch động: tam giác Pascal.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đường đi trên lưới',
              level: 'dễ',
              statement: <p>Đi từ ô (0, 0) đến ô (m, n), mỗi bước sang phải hoặc xuống một ô. Có bao nhiêu đường, mod 10^9 + 7? (m, n ≤ 10^6)</p>,
              hints: [<>Mọi đường gồm đúng m bước xuống và n bước sang phải.</>],
              solution: <p>Chọn vị trí của m bước xuống trong m + n bước: C(m + n, m).</p>,
            },
            {
              title: 'Chia kẹo',
              level: 'trung bình',
              statement: <p>Chia n viên kẹo giống nhau cho k em, mỗi em ít nhất một viên. Có bao nhiêu cách? (k ≤ n ≤ 10^6, mod 10^9 + 7)</p>,
              hints: [<>Xếp n viên thành hàng, đặt k − 1 vách ngăn vào n − 1 khe giữa các viên.</>],
              solution: <p>C(n − 1, k − 1). Nếu cho phép em không có viên nào: C(n + k − 1, k − 1). Xem thêm bài A15.</p>,
            },
            {
              title: 'Hệ số nhị thức theo modulo nhỏ',
              level: 'khó',
              statement: <p>Tính C(n, k) mod p với n, k ≤ 10^18 và p nguyên tố ≤ 10^5.</p>,
              hints: [<>n! có thể chia hết cho p, nên công thức giai thừa không dùng trực tiếp được.</>, <>Viết n và k trong cơ số p.</>],
              solution: <p>Định lý Lucas: C(n, k) ≡ ∏ C(n_i, k_i) (mod p) với n_i, k_i là chữ số cơ số p của n, k. Mỗi C(n_i, k_i) có n_i &lt; p, dùng bảng giai thừa đến p − 1.</p>,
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
