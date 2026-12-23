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
        <Problem name="Đèn chiếu trên đường dài" file={meta.problemFile}>
          <p>
            Một con đường đánh số các mét từ 0 tới <M>{'10^9'}</M>. Có <M>{'n'}</M> ngọn đèn, đèn thứ i chiếu sáng mọi điểm nguyên từ <M>{'l_i'}</M> tới <M>{'r_i'}</M>. Hãy cho biết:
          </p>
          <ul className="list-disc pl-6">
            <li>số đèn lớn nhất cùng chiếu vào một điểm nguyên;</li>
            <li>số điểm nguyên được ít nhất một đèn chiếu.</li>
          </ul>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n'}</M>; <M>{'n'}</M> dòng tiếp, mỗi dòng <M>{'l_i\\ r_i'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> hai dòng, lần lượt hai đáp án.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>; <M>{'0 \\le l_i \\le r_i \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Nếu tọa độ chỉ tới <M>{'10^6'}</M>, mảng hiệu (bài B10) trên cả trục là xong: +1 tại <M>{'l'}</M>, −1 tại <M>{'r + 1'}</M>, cộng dồn. Nhưng trục dài <M>{'10^9'}</M>: mảng 4 GB, và
            cộng dồn <M>{'10^9'}</M> ô.
          </p>
          <p>
            Quan sát: số đèn chiếu chỉ thay đổi tại các mốc <M>{'l_i'}</M> và <M>{'r_i + 1'}</M>. Có tối đa <M>{'2n'}</M> mốc. Giữa hai mốc liên tiếp, mọi điểm có cùng số đèn chiếu.
          </p>
          <p>
            <b>Nén tọa độ:</b> gom các mốc, sắp xếp, bỏ trùng thành mảng <M>{'\\text{vals}'}</M> dài <M>{'k \\le 2n'}</M>. Thay mỗi tọa độ thật bằng chỉ số của nó trong vals (tìm bằng{' '}
            <M>{'\\text{lower\\_bound}'}</M>). Chạy mảng hiệu trên chỉ số <M>{'0..k-1'}</M>, và khi cần độ dài thật thì đọc lại <M>{'\\text{vals}[t+1] - \\text{vals}[t]'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Trục trên cùng là tọa độ thật. Các bước: gom mốc, sắp xếp, khử trùng (ô mờ bị bỏ), tra chỉ số cho từng đoạn (x, y), ghi dấu mảng hiệu, rồi quét từng nửa khoảng giữa hai mốc liên
          tiếp (vùng tô trên trục).
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Ví dụ 1: các đoạn [1, 5], [3, 8], [4, 4], [10, 12]. Mốc gom được: 1, 6, 3, 9, 4, 5, 10, 13; sắp xếp và khử trùng thành vals = 1, 3, 4, 5, 6, 9, 10, 13.</p>
        <HandTrace def={sim} input={'4\n1 5\n3 8\n4 4\n10 12'} anchors={['cong-don']} cols={['t', 'khoảng', 'số phủ', 'lớn nhất', 'điểm phủ']} caption="Quét các nửa khoảng giữa hai mốc liên tiếp" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Giữ thứ tự.</b> vals tăng ngặt nên <M>{'u < v \\iff \\text{idx}(u) < \\text{idx}(v)'}</M>. Mảng hiệu chỉ cần biết thứ tự trước sau của các mốc, nên chạy trên chỉ số cho cùng
            kết quả như trên trục thật.
          </p>
          <p>
            <b>Số phủ không đổi giữa hai mốc.</b> Với điểm p thỏa <M>{'\\text{vals}[t] \\le p < \\text{vals}[t+1]'}</M>, mọi đèn có <M>{'l_i \\le p'}</M> cũng có <M>{'l_i \\le \\text{vals}[t]'}</M>{' '}
            (vì <M>{'l_i'}</M> là một mốc), tương tự với <M>{'r_i + 1'}</M>. Vậy p và <M>{'\\text{vals}[t]'}</M> bị cùng một tập đèn chiếu. Ngoài mốc cuối cùng không còn đèn nào.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Gom <M>{'O(n)'}</M>, sắp xếp <M>{'O(n \\log n)'}</M>, khử trùng <M>{'O(n)'}</M>, mỗi lần tra <M>{'O(\\log n)'}</M>, quét <M>{'O(n)'}</M>: tổng <M>{'O(n \\log n)'}</M>. Bộ nhớ{' '}
            <M>{'O(n)'}</M>, không phụ thuộc độ lớn tọa độ.
          </p>
          <ul>
            <li>C++: r + 1 có thể bằng 10^9 + 1 (vẫn vừa int), nhưng số điểm phủ tới 10^9 + 1 nên dùng long long cho chắc.</li>
            <li>Python: bản cài đặt tra bằng dict {'{v: i}'} thay cho bisect_left (O(1) mỗi lần tra) và khử trùng bằng dict.fromkeys; dữ liệu đã sắp xếp nên thứ tự được giữ.</li>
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
          maxHeight="32rem"
        />
        <Callout>
          <p>
            Bộ ba nén tọa độ trong C++ nên thuộc lòng: <code>sort</code>, <code>erase(unique(...), end)</code>, <code>lower_bound(...) - begin</code>. Nếu chỉ cần thứ hạng mà không cần tọa độ
            thật nữa, có thể ghi đè mỗi phần tử bằng chỉ số của nó.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Gọi unique khi chưa sắp xếp"
          why={<p>unique chỉ gộp phần tử trùng đứng liền nhau; mảng chưa sắp xếp vẫn còn trùng.</p>}
          wrong={'vals.erase(unique(vals.begin(), vals.end()), vals.end());'}
          right={'sort(vals.begin(), vals.end());\nvals.erase(unique(vals.begin(), vals.end()), vals.end());'}
        />
        <Mistake
          title="2. Quên erase sau unique"
          why={<p>unique trả về vị trí kết thúc mới nhưng không đổi size; phần đuôi chứa giá trị rác, vals.size() vẫn là 2n.</p>}
          wrong={'unique(vals.begin(), vals.end());'}
          right={'vals.erase(unique(vals.begin(), vals.end()), vals.end());'}
        />
        <Mistake
          title="3. Chỉ gom l và r, rồi tra r + 1"
          why={<p>r + 1 không có trong vals, lower_bound trỏ tới mốc lớn hơn kế tiếp: đoạn bị kéo dài tới mốc đó.</p>}
          wrong={'vals.push_back(L[i]); vals.push_back(R[i]);\n... lower_bound(..., R[i] + 1)'}
          right={'vals.push_back(L[i]); vals.push_back(R[i] + 1);\n... lower_bound(..., R[i] + 1)'}
        />
        <Mistake
          title="4. Đếm độ dài bằng chỉ số"
          why={<p>Sau khi nén, khoảng cách giữa hai chỉ số liền nhau luôn là 1, nhưng khoảng cách thật là vals[t + 1] − vals[t].</p>}
          wrong={'if (cur > 0) covered += 1;'}
          right={'if (cur > 0) covered += vals[t + 1] - vals[t];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Giá trị hoặc tọa độ rất lớn (10^9, 10^18, có thể âm) nhưng số lượng ít (n ≤ 10^5–10^6).</li>
            <li>Thuật toán chỉ cần so sánh lớn nhỏ, không cần phép cộng trừ trên giá trị: đếm nghịch thế, cây Fenwick theo giá trị (F13), mảng đếm.</li>
            <li>Bài đoạn thẳng, hình chữ nhật trên trục lớn cần mảng hiệu hoặc quét.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Thứ hạng',
              level: 'dễ',
              statement: <p>Cho n ≤ 2·10^5 số tới 10^9 (có thể trùng). In thứ hạng của từng số (số nhỏ nhất hạng 1, bằng nhau cùng hạng).</p>,
              hints: [<>Hạng = chỉ số trong vals + 1.</>],
              solution: <p>sort, unique, rồi mỗi số in lower_bound + 1. O(n log n).</p>,
            },
            {
              title: 'Diện tích hợp các hình chữ nhật',
              level: 'trung bình',
              statement: <p>n ≤ 300 hình chữ nhật trục song song, tọa độ tới 10^9. Tính diện tích phần hợp.</p>,
              hints: [<>Nén riêng hoành độ và tung độ: lưới tối đa 600 × 600 ô.</>, <>Mảng hiệu hai chiều (B10) trên lưới nén, ô có số phủ &gt; 0 thì cộng diện tích thật.</>],
              solution: <p>Ô nén (i, j) có diện tích (xs[i+1] − xs[i]) · (ys[j+1] − ys[j]). O(n²) sau khi nén.</p>,
            },
            {
              title: 'Đếm nghịch thế trên giá trị lớn',
              level: 'khó',
              statement: <p>n ≤ 2·10^5 số tới 10^18. Đếm cặp i &lt; j mà a_i &gt; a_j, dùng cây Fenwick.</p>,
              hints: [<>Fenwick cần chỉ số nhỏ: nén giá trị về 1..k.</>],
              solution: <p>Nén, duyệt từ trái sang, đếm số phần tử đã gặp có hạng lớn hơn bằng Fenwick (F13). O(n log n). (Hoặc trộn như bài B2, không cần nén.)</p>,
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
