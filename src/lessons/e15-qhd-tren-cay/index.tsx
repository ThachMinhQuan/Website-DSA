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
        <Problem name="Bữa tiệc" file={meta.problemFile}>
          <p>
            Công ty có n người, sơ đồ quản lý là một cây (n − 1 quan hệ trực tiếp u − v). Người v có độ vui w<sub>v</sub>. Mời một nhóm người dự tiệc sao cho không có hai người có quan hệ trực tiếp
            cùng đi, và tổng độ vui lớn nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>, 1 ≤ w<sub>v</sub> ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Treo cây ở đỉnh 1. Mỗi cây con là một bài toán nhỏ, nhưng cha cần biết đỉnh con có được chọn hay không. Vì vậy mỗi đỉnh giữ hai số:</p>
          <ul>
            <li>
              <M>{'f_1[v] = w_v + \\sum_{c} f_0[c]'}</M>: chọn v thì mọi con không được chọn.
            </li>
            <li>
              <M>{'f_0[v] = \\sum_{c} \\max(f_0[c], f_1[c])'}</M>: không chọn v thì mỗi con tự quyết.
            </li>
          </ul>
          <p>Giá trị được tính ở con rồi <b>gửi lên cha</b>. Đáp án max(f0[1], f1[1]).</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Mỗi lượt một đỉnh gửi f0, f1 lên cha. Bước cuối tô các đỉnh được mời; đỉnh mờ là không mời.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'3\n5 1 5\n1 2\n2 3'} anchors={['cha-chon', 'cha-bo']} cols={['v', 'cha', 'f0[cha]', 'f1[cha]']} caption="Đường thẳng 1 − 2 − 3" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Cố định việc chọn hay không chọn v. Các cây con của v không có cạnh nối với nhau, chỉ nối với v, nên chúng độc lập: lời giải tốt nhất là tổng lời giải tốt nhất của từng cây con, mỗi cây con
            chỉ phải tuân theo một điều kiện về gốc của nó (bị cấm chọn nếu v được chọn). Đó đúng là hai công thức trên.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi cạnh gửi lên một lần: O(n) thời gian và bộ nhớ.</p>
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
            Cách viết thường gặp là DFS đệ quy: tính hết các con rồi tính cha khi rời đỉnh. Ở đây dùng thứ tự BFS rồi duyệt ngược để tránh đệ quy sâu tới 2·10<sup>5</sup> tầng.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chỉ lưu một giá trị"
          why={<p>Cha không biết lời giải tốt nhất của con có chọn con hay không, nên vi phạm ràng buộc kề nhau.</p>}
          wrong={'f[p] += f[v];  // f[v] = tốt nhất của cây con v'}
          right={'f1[p] += f0[v];\nf0[p] += max(f0[v], f1[v]);'}
        />
        <Mistake
          title="2. Tính cha trước con"
          why={<p>Duyệt xuôi thứ tự BFS thì f0[v], f1[v] của con chưa có khi gửi.</p>}
          wrong={'for (int i = 1; i < n; i++) { int v = order[i]; ... }'}
          right={'for (int i = n - 1; i >= 1; i--) { int v = order[i]; ... }'}
        />
        <Mistake
          title="3. Tràn int"
          why={<p>Tổng tới 2·10^5 · 10^9 = 2·10^14.</p>}
          wrong={'vector<int> f0(n + 1), f1(n + 1);'}
          right={'vector<long long> f0(n + 1), f1(n + 1);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Dữ liệu là cây, đáp án cho cả cây ghép từ đáp án các cây con: QHĐ trên cây.</li>
            <li>Ràng buộc giữa cha và con (không cùng chọn, cùng màu...): thêm một chiều trạng thái cho đỉnh.</li>
            <li>Cần đáp án cho mọi đỉnh làm gốc: xem kỹ thuật đổi gốc (E16).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Kích thước cây con',
              level: 'dễ',
              statement: <p>Với mỗi đỉnh, đếm số đỉnh trong cây con của nó.</p>,
              hints: [<>sz[v] = 1 + Σ sz[con].</>],
              solution: <p>Khởi tạo sz = 1, duyệt ngược thứ tự BFS, sz[par[v]] += sz[v].</p>,
            },
            {
              title: 'Phủ đỉnh nhỏ nhất',
              level: 'trung bình',
              statement: <p>Chọn ít đỉnh nhất sao cho mọi cạnh có ít nhất một đầu được chọn.</p>,
              hints: [<>Không chọn v thì mọi con phải được chọn.</>],
              solution: <p>g1[v] = 1 + Σ min(g0[c], g1[c]); g0[v] = Σ g1[c]. Đáp án min ở gốc.</p>,
            },
            {
              title: 'Đường kính',
              level: 'khó',
              statement: <p>Tìm đường đi dài nhất trên cây có trọng số cạnh dương.</p>,
              hints: [<>Mỗi đỉnh gửi lên "nhánh xuống sâu nhất".</>],
              solution: <p>down[v] = max(down[c] + w); đường kính qua v = tổng hai nhánh sâu nhất từ hai con khác nhau.</p>,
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
