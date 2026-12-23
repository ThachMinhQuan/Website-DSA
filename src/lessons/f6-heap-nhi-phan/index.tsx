import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Hàng đợi ưu tiên" file={meta.problemFile}>
          <p>Cài một tập hợp số nguyên (có thể trùng), ban đầu rỗng, với q thao tác:</p>
          <ul>
            <li>
              <code>1 x</code>: thêm x.
            </li>
            <li>
              <code>2</code>: in số nhỏ nhất rồi xoá nó (một lần xuất hiện).
            </li>
            <li>
              <code>3</code>: in số nhỏ nhất, không xoá.
            </li>
          </ul>
          <p>
            Với thao tác 2, 3 khi tập rỗng, in <code>EMPTY</code>. Cuối cùng in số phần tử còn lại. Hãy tự cài heap, không dùng thư viện.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 10<sup>5</sup>, |x| ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Giữ mảng đã sắp thì thêm tốn O(n); giữ mảng lộn xộn thì tìm min tốn O(n). <b>Heap</b> ở giữa: không sắp hẳn, chỉ đòi <b>cha ≤ con</b> trên một cây nhị phân đầy đủ. Như sơ đồ tổ chức mà mỗi
            sếp giỏi hơn nhân viên của mình: người đứng đầu là giỏi nhất, còn hai nhân viên cùng cấp thì không cần so.
          </p>
          <p>
            Cây đầy đủ cất gọn trong mảng: ô i có con 2i, 2i + 1, cha i/2. Thêm vào ô cuối rồi <b>vun lên</b>; lấy gốc thì đưa ô cuối lên gốc rồi <b>vun xuống</b>. Cây cao log n nên mỗi thao tác O(log
            n).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'8\n1 5\n1 3\n1 8\n3\n2\n1 1\n2\n2'} anchors={['them', 'xem', 'lay']} cols={['thao tác', 'sz', 'gốc']} caption="Ví dụ 1 (gốc ngay sau bước, trước khi vun)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> ô 1..sz tạo thành cây đầy đủ và mọi cha ≤ con. Khi đó gốc là nhỏ nhất (đi từ bất kỳ nút nào lên gốc, giá trị chỉ giảm).
          </p>
          <p>
            Thêm: thứ tự chỉ có thể sai giữa phần tử mới và cha của nó. Đổi chỗ thì cha mới nhỏ hơn cả hai con (con kia vốn ≥ cha cũ &gt; phần tử mới); chỗ sai dời lên một tầng. Lấy: chỉ sai ở gốc; đổi
            với con nhỏ hơn thì con đó thành cha hợp lệ của con kia, chỗ sai dời xuống một tầng.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Thêm, lấy: O(log n); xem: O(1). Tổng O(q log q), bộ nhớ O(q).</p>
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
            Trong thi, dùng sẵn priority_queue (C++, mặc định lấy lớn nhất) hoặc heapq (Python, lấy nhỏ nhất). Tự cài một lần để hiểu vì sao chúng nhanh, và để sửa được khi cần thao tác đặc biệt (giảm
            khoá, xoá phần tử bất kỳ).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Vun xuống đổi với con bất kỳ"
          why={<p>Đổi với con lớn hơn thì con lớn hơn thành cha của con nhỏ hơn: sai thứ tự.</p>}
          wrong={'int c = 2 * i;\nif (heap[i] > heap[c]) swap(heap[i], heap[c]);'}
          right={'int c = 2 * i;\nif (c + 1 <= sz && heap[c + 1] < heap[c]) c++;\nif (heap[i] > heap[c]) swap(heap[i], heap[c]);'}
        />
        <Mistake
          title="2. Quên kiểm tra con phải tồn tại"
          why={<p>Ô 2i + 1 có thể vượt sz, đọc phải giá trị cũ đã bị lấy ra.</p>}
          wrong={'if (heap[c + 1] < heap[c]) c++;'}
          right={'if (c + 1 <= sz && heap[c + 1] < heap[c]) c++;'}
        />
        <Mistake
          title="3. Đánh số từ 0 nhưng dùng công thức từ 1"
          why={<p>Với gốc ở ô 0, con là 2i + 1, 2i + 2 và cha (i − 1)/2.</p>}
          wrong={'// heap[0] là gốc\nint c = 2 * i;'}
          right={'// heap[0] là gốc\nint c = 2 * i + 1;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Liên tục lấy phần tử nhỏ nhất/lớn nhất trong khi vẫn thêm phần tử mới.</li>
            <li>Dijkstra, Prim, ghép Huffman, lập lịch "việc gấp nhất trước", k phần tử lớn nhất của dòng dữ liệu.</li>
            <li>Chỉ cần min/max chứ không cần thứ tự đầy đủ hay tìm phần tử bất kỳ (khi đó dùng set).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'k số lớn nhất',
              level: 'dễ',
              statement: <p>Dòng n số, in k số lớn nhất (k ≪ n), bộ nhớ chỉ O(k).</p>,
              hints: [<>Min-heap giữ k số lớn nhất đến giờ.</>],
              solution: <p>Số mới lớn hơn gốc thì thay gốc rồi vun xuống. O(n log k).</p>,
            },
            {
              title: 'Trộn k dãy đã sắp',
              level: 'trung bình',
              statement: <p>Trộn k dãy đã sắp tăng thành một dãy sắp tăng.</p>,
              hints: [<>Heap giữ phần tử đầu của mỗi dãy.</>],
              solution: <p>Lấy min ra, đẩy phần tử kế tiếp của dãy đó vào. O(N log k).</p>,
            },
            {
              title: 'Trung vị động',
              level: 'trung bình',
              statement: <p>Sau mỗi số mới, in trung vị các số đã có.</p>,
              hints: [<>Hai heap: max-heap nửa nhỏ, min-heap nửa lớn.</>],
              solution: <p>Giữ cỡ hai heap lệch nhau không quá 1; trung vị là gốc của heap lớn hơn.</p>,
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
