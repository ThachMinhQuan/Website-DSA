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
        <Problem name="Dãy con tăng" file={meta.problemFile}>
          <p>
            Cho dãy n số nguyên. Chọn ra một số phần tử, giữ nguyên thứ tự, sao cho chúng <b>tăng ngặt</b>. Dãy chọn được dài nhất là bao nhiêu phần tử? (Các phần tử được chọn không cần đứng liền
            nhau.)
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>, <M>{'|a_i| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <b>Cách O(n²).</b> Gọi dp[i] là độ dài dãy tăng dài nhất <b>kết thúc tại i</b>. Phần tử đứng ngay trước a[i] trong dãy đó là một a[j] &lt; a[i] với j &lt; i, nên
          </p>
          <p className="text-center">
            <M>{'dp[i] = 1 + \\max\\{dp[j] : j < i,\\ a_j < a_i\\}'}</M> (hoặc 1 nếu không có j nào).
          </p>
          <p>Với n = 2·10^5 thì n² quá lớn. Cần tìm max nhanh hơn.</p>
          <p>
            <b>Cách O(n log n).</b> Với mỗi độ dài L, trong các dãy tăng dài L đã gặp, chỉ đáng giữ dãy có <b>phần tử cuối nhỏ nhất</b>: đuôi càng nhỏ càng dễ nối tiếp. Gọi đuôi đó là tails[L
            − 1]. Mảng tails luôn tăng ngặt. Gặp x mới: tìm nhị phân k = số đuôi nhỏ hơn x. Dãy dài nhất kết thúc bằng x dài k + 1 (đây chính là dp của x). Nếu k bằng độ dài tails thì thêm x vào
            cuối; nếu không thì x thay tails[k] vì x ≤ tails[k].
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Hàng dp bên trên là giá trị của cách O(n²), lấy ra miễn phí từ vị trí k. Bên dưới là mảng tails với các ô được so trong lúc tìm nhị phân.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['them', 'thay']} cols={['x', 'k', 'độ dài']} caption="Ví dụ 1: 3 1 4 1 5 9 2 6" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>tails luôn tăng ngặt.</b> Một dãy tăng dài L + 1 có phần tử thứ L nhỏ hơn đuôi của nó, nên đuôi nhỏ nhất của độ dài L nhỏ hơn đuôi nhỏ nhất của độ dài L + 1.
          </p>
          <p>
            <b>k đúng là dp − 1.</b> x nối được sau một dãy dài L khi và chỉ khi có dãy dài L có đuôi &lt; x, tức tails[L − 1] &lt; x. Các L như vậy chính là L = 1..k (vì tails tăng), nên dãy dài
            nhất kết thúc bằng x dài k + 1. Sau đó cập nhật tails[k] = min(tails[k], x) giữ đúng định nghĩa.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi phần tử một lần tìm nhị phân trên mảng dài tối đa n: O(n log n). Bộ nhớ O(n). Cách dp thuần là O(n²): đủ cho n ≤ 5000.</p>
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
            Cần in chính dãy con: lưu dp[i] = k + 1 và (tùy chọn) chỉ số phần tử đứng trước. Đi ngược từ cuối, mỗi lần tìm phần tử có dp bằng độ dài cần và nhỏ hơn phần tử vừa chọn, như bước cuối của
            mô phỏng.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng upper_bound cho dãy tăng ngặt"
          why={<p>Với 5 5 5, upper_bound cho độ dài 3: hai số bằng nhau bị nối với nhau.</p>}
          wrong={'auto it = upper_bound(tails.begin(), tails.end(), x);'}
          right={'auto it = lower_bound(tails.begin(), tails.end(), x);'}
        />
        <Mistake
          title="2. In tails như là dãy con"
          why={<p>tails không nhất thiết là một dãy con hợp lệ (xem bộ "Tails không là dãy").</p>}
          wrong={'for (auto x : tails) cout << x << " ";'}
          right={'// lưu dp[i], truy vết ngược từ cuối dãy'}
        />
        <Mistake
          title="3. Chỉ thêm, không thay"
          why={<p>Không thay đuôi bằng phần tử nhỏ hơn thì bỏ lỡ các dãy tốt hơn về sau: 3 4 1 2 3 cho 2 thay vì 3.</p>}
          wrong={'if (tails.empty() || x > tails.back()) tails.push_back(x);'}
          right={'auto it = lower_bound(...);\nif (it == tails.end()) tails.push_back(x);\nelse *it = x;'}
        />
        <Mistake
          title="4. Nhầm dãy con với đoạn con"
          why={<p>Dãy con không cần liên tiếp. Đếm đoạn tăng liên tiếp dài nhất là bài khác, dễ hơn nhiều.</p>}
          wrong={'if (a[i] > a[i - 1]) len++; else len = 1;'}
          right={'// dãy con: được bỏ qua phần tử, dùng tails'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Chọn nhiều nhất các phần tử giữ thứ tự mà tăng/giảm": LIS.</li>
            <li>Bài hai chiều (xếp hộp, phong bì lồng nhau): sắp theo chiều thứ nhất rồi LIS theo chiều thứ hai (chú ý thứ tự khi bằng nhau).</li>
            <li>Số dãy giảm ít nhất để phủ dãy = độ dài dãy tăng dài nhất (định lý Dilworth).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Dãy không giảm',
              level: 'dễ',
              statement: <p>Cho phép các phần tử bằng nhau (dãy không giảm). Độ dài dài nhất?</p>,
              hints: [<>Chỉ đổi lower_bound thành upper_bound.</>],
              solution: <p>Số bằng x được nối sau x, nên tìm vị trí đầu tiên có tails[k] &gt; x.</p>,
            },
            {
              title: 'Phong bì lồng nhau',
              level: 'trung bình',
              statement: <p>n phong bì (w, h). Phong bì A bỏ vừa vào B nếu w_A &lt; w_B và h_A &lt; h_B. Lồng được nhiều nhất bao nhiêu phong bì?</p>,
              hints: [<>Sắp w tăng dần; w bằng nhau thì h giảm dần, rồi LIS theo h.</>],
              solution: <p>h giảm dần khi w bằng nhau ngăn hai phong bì cùng w bị chọn chung. O(n log n).</p>,
            },
            {
              title: 'In dãy',
              level: 'trung bình',
              statement: <p>In một dãy con tăng dài nhất.</p>,
              hints: [<>Lưu tailIdx[k] và prev[i] = tailIdx[k − 1] lúc xử lý i.</>],
              solution: <p>Bắt đầu từ tailIdx[cuối], đi theo prev. O(n log n).</p>,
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
