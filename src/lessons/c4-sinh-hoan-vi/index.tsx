import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Những thứ tự tiếp theo" file={meta.problemFile}>
          <p>
            Các hoán vị của <M>{'1, 2, \\dots, n'}</M> được xếp theo thứ tự từ điển. Cho một hoán vị p, in <M>{'k'}</M> hoán vị đứng ngay sau p. Nếu gặp hoán vị cuối cùng trước khi đủ k thì dừng.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n, k'}</M>; dòng 2 là p.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 10'}</M>; <M>{'1 \\le k \\le 10^5'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Có thể sinh lại toàn bộ n! hoán vị rồi tìm p, nhưng 10! = 3,6 triệu. <b>Phương pháp sinh</b> đi thẳng từ một cấu hình sang cấu hình kế tiếp, giống như cộng 1 vào một số: thay đổi ở
            phía cuối nhiều nhất có thể, phía đầu ít nhất có thể.
          </p>
          <ol className="list-decimal pl-6">
            <li>
              Tìm từ phải sang vị trí i đầu tiên có <M>{'a_i < a_{i+1}'}</M>. Đuôi sau i đang giảm dần, tức là đã "lớn nhất", không thể tăng nếu chỉ xếp lại đuôi. Không có i: đây là hoán vị cuối.
            </li>
            <li>
              Trong đuôi, chọn <M>{'a_j'}</M> nhỏ nhất mà lớn hơn <M>{'a_i'}</M> (vì đuôi giảm, đó là số đầu tiên từ phải lớn hơn <M>{'a_i'}</M>). Đổi <M>{'a_i'}</M> với <M>{'a_j'}</M>.
            </li>
            <li>Đảo ngược đuôi để nó tăng dần, tức là nhỏ nhất.</li>
          </ol>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Vùng "đuôi giảm dần" lớn dần khi i lùi; j tìm số để đổi; sau khi đổi và đảo, đuôi chuyển thành tăng dần (tô xanh). Thử bộ "Đuôi dài phải đảo" để thấy bước đảo làm thay đổi nhiều vị trí
          cùng lúc.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'4 2\n2 4 3 1'} anchors={['tim-i', 'tim-j', 'doi', 'dao', 'in']} cols={['i', 'j', 'hoán vị']} caption="Ví dụ 2: hai lần sinh kế tiếp từ 2 4 3 1" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Gọi q là hoán vị kế tiếp thật sự của p. Mọi hoán vị lớn hơn p mà giữ nguyên tiền tố <M>{'a_0..a_i'}</M> phải xếp lại đuôi thành thứ lớn hơn, nhưng đuôi đã giảm dần (lớn nhất): không có.
            Vậy q phải đổi ở vị trí ≤ i, và để q nhỏ nhất thì giữ nguyên <M>{'a_0..a_{i-1}'}</M>, đổi ở đúng vị trí i.
          </p>
          <p>
            Ở vị trí i, q cần số nhỏ nhất trong <M>{'\\{a_i, \\dots, a_{n-1}\\}'}</M> mà lớn hơn <M>{'a_i'}</M>, chính là <M>{'a_j'}</M>. Phần còn lại xếp tăng dần để nhỏ nhất. Sau khi đổi, đuôi vẫn
            giảm dần nên đảo ngược cho ra đúng dãy tăng dần.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi lần sinh <M>{'O(n)'}</M> trường hợp xấu; k lần là <M>{'O(kn)'}</M> ≈ <M>{'10^6'}</M>. Thực ra trung bình mỗi lần chỉ đụng tới vài phần tử cuối (đuôi thường ngắn). Bộ nhớ{' '}
            <M>{'O(n)'}</M>.
          </p>
          <ul>
            <li>C++: thư viện có sẵn next_permutation làm đúng thuật toán này.</li>
            <li>Python: itertools.permutations sinh từ đầu, không bắt đầu từ p cho trước được; bài này tự cài.</li>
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
            Cách thứ hai là <b>quay lui</b>: hàm try(pos) thử lần lượt mọi số chưa dùng (mảng used[]) cho vị trí pos. Cây lựa chọn có n tầng, tầng k có n − k nhánh. Cách này cần đệ quy nhưng
            dễ thêm điều kiện cắt nhánh (bài C6 N quân hậu).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Sắp xếp đuôi thay vì đảo"
          why={<p>Đúng nhưng tốn O(n log n); đuôi đã giảm dần nên đảo ngược O(n) là đủ.</p>}
          wrong={'sort(a.begin() + i + 1, a.end());'}
          right={'reverse(a.begin() + i + 1, a.end());'}
        />
        <Mistake
          title="2. Đổi a[i] với a[i + 1]"
          why={<p>a[i + 1] là số lớn nhất của đuôi, không phải số nhỏ nhất lớn hơn a[i]: bỏ qua nhiều hoán vị.</p>}
          wrong={'swap(a[i], a[i + 1]);'}
          right={'int j = n - 1;\nwhile (a[j] < a[i]) j--;\nswap(a[i], a[j]);'}
        />
        <Mistake
          title="3. Quên kiểm tra i < 0"
          why={<p>Ở hoán vị cuối, i = −1 và a[i] ra ngoài mảng.</p>}
          wrong={'while (i >= 0 && a[i] > a[i + 1]) i--;\nint j = n - 1;'}
          right={'while (i >= 0 && a[i] > a[i + 1]) i--;\nif (i < 0) return false;'}
        />
        <Mistake
          title="4. Dãy có phần tử trùng mà dùng dấu >"
          why={<p>Với dãy có giá trị lặp (sinh hoán vị lặp), phải so sánh ≥ / ≤ để bỏ qua các số bằng nhau.</p>}
          wrong={'while (i >= 0 && a[i] > a[i + 1]) i--;\nwhile (a[j] < a[i]) j--;'}
          right={'while (i >= 0 && a[i] >= a[i + 1]) i--;\nwhile (a[j] <= a[i]) j--;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Liệt kê theo thứ tự từ điển", "cấu hình tiếp theo", "bắt đầu từ cấu hình cho trước".</li>
            <li>Thử mọi thứ tự của n ≤ 10 đối tượng (lịch trình, đường đi qua các thành phố nhỏ).</li>
            <li>Tìm thứ tự của một hoán vị hoặc hoán vị thứ k: không sinh, đếm bằng giai thừa.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Hoán vị liền trước',
              level: 'dễ',
              statement: <p>Cho hoán vị p, in hoán vị đứng ngay trước p.</p>,
              hints: [<>Đổi chiều mọi so sánh: tìm i có a[i] &gt; a[i + 1], tìm j có a[j] &lt; a[i].</>],
              solution: <p>Đối xứng với sinh kế tiếp (C++: prev_permutation). O(n).</p>,
            },
            {
              title: 'Thứ tự của hoán vị',
              level: 'trung bình',
              statement: <p>n ≤ 20. Cho hoán vị p, cho biết p đứng thứ mấy theo thứ tự từ điển.</p>,
              hints: [<>Ở vị trí i, đếm số chưa dùng nhỏ hơn p[i]: mỗi số như vậy ứng với (n − 1 − i)! hoán vị đứng trước.</>],
              solution: <p>Cộng dồn cnt · (n−1−i)!, cộng 1. O(n²) (hoặc O(n log n) với Fenwick). 20! vừa long long.</p>,
            },
            {
              title: 'Xếp chỗ có điều kiện',
              level: 'khó',
              statement: <p>n ≤ 10 bạn, có m cặp không được ngồi cạnh nhau. Đếm số cách xếp hàng thỏa mãn.</p>,
              hints: [<>Quay lui: đặt từng vị trí, cắt khi bạn vừa đặt xung khắc với bạn ngay trước.</>],
              solution: <p>Quay lui với used[] và kiểm tra cặp kề khi đặt: duyệt ít hơn nhiều so với 10! = 3,6 triệu. (Bitmask DP ở nhóm E cho O(2^n · n²).)</p>,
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
