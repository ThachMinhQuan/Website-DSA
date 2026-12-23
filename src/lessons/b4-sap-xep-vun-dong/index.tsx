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
        <Problem name="Vun đống" file={meta.problemFile}>
          <p>
            Cho dãy <M>{'a_0, \\dots, a_{n-1}'}</M>. Dựng max-heap trên mảng bằng cách vun từ dưới lên (vun lần lượt các nút <M>{'\\lfloor n/2 \\rfloor - 1, \\dots, 1, 0'}</M>; khi vun, đổi
            nút với con lớn hơn, nếu hai con bằng nhau thì chọn con trái). In mảng sau khi dựng heap, rồi in dãy đã sắp tăng dần.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n'}</M>; dòng 2 gồm <M>{'n'}</M> số nguyên.
          </p>
          <p>
            <b>Kết quả ra:</b> dòng 1 là mảng sau khi dựng heap; dòng 2 là dãy đã sắp.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>; <M>{'|a_i| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Sắp xếp chọn (B1) mất <M>{'O(n)'}</M> mỗi lượt chỉ để tìm phần tử lớn nhất. Nếu có một cấu trúc trả về phần tử lớn nhất nhanh, sắp xếp chọn sẽ nhanh theo. Đó là <b>heap</b>.
          </p>
          <p>
            <b>Max-heap</b> là cây nhị phân đầy đủ (lấp từng tầng, từ trái sang phải) mà mỗi nút không nhỏ hơn các con của nó. Gốc là phần tử lớn nhất. Cây đầy đủ lưu ngay trong mảng, không
            cần con trỏ:
          </p>
          <MB>{'\\text{con của } i: \\ 2i + 1,\\ 2i + 2 \\qquad \\text{cha của } i: \\ \\lfloor (i - 1)/2 \\rfloor'}</MB>
          <p>
            <b>Vun xuống (sift down).</b> Nếu chỉ nút i sai (nhỏ hơn con), đổi nó với con lớn hơn và lặp lại ở vị trí mới. Cây cao <M>{'\\log_2 n'}</M> nên tốn <M>{'O(\\log n)'}</M>.
          </p>
          <ol>
            <li>Dựng heap: vun các nút từ <M>{'\\lfloor n/2 \\rfloor - 1'}</M> về 0 (các nút sau đó là lá, đã là heap).</li>
            <li>Lặp: đổi gốc (lớn nhất) với phần tử cuối của heap, thu nhỏ heap một ô, vun gốc xuống.</li>
          </ol>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Cây và mảng là cùng một dữ liệu: số nhỏ dưới mỗi nút là chỉ số mảng. Đường đi của lần vun đang chạy được tô; hai con được so sánh có viền gạch. Ở pha 2, các nút đã rời heap nối bằng
          nét đứt và nằm trong vùng "đã sắp" của mảng.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Dựng heap cho 4 10 3 5 1 8 6, chỉ ghi các lần đổi chỗ (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input={'4 10 3 5 1 8 6'} anchors={['doi']} cols={['kích thước heap', 'i', 'c', 'a[i]', 'a[c]']} caption="Các lần đổi chỗ, giá trị sau khi đổi" />
        <p className="prose-ctq">
          Ba lần đổi đầu thuộc pha dựng heap: được 10 5 8 4 1 3 6, khớp với dòng 1 của ví dụ. Các dòng sau là pha 2, kích thước heap giảm dần.
        </p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Vun xuống đúng.</b> Giả sử hai cây con của i đã là heap. Đổi a[i] với con lớn hơn c: nút i giờ lớn hơn cả hai con. Cây con bên kia không đổi. Cây con tại c chỉ có thể sai ở gốc
            c, nên vun tiếp từ c. Khi dừng, mọi nút trên đường đi đều đúng.
          </p>
          <p>
            <b>Dựng heap đúng.</b> Vun theo thứ tự chỉ số giảm dần: khi vun nút i, các con 2i + 1, 2i + 2 có chỉ số lớn hơn nên đã được vun, cây con của chúng đã là heap.
          </p>
          <p>
            <b>Pha 2 đúng.</b> Bất biến: a[0..end] là heap, a[end+1..n) chứa các phần tử lớn nhất theo đúng thứ tự, và không nhỏ hơn phần tử nào trong heap. Đổi gốc về ô end giữ bất biến; chỉ
            gốc mới có thể sai nên một lần vun gốc là đủ.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Dựng heap <M>{'O(n)'}</M>: nút ở độ cao h vun tối đa h tầng, có khoảng <M>{'n/2^{h+1}'}</M> nút như vậy, tổng <M>{'\\sum_h h \\cdot n/2^{h+1} = O(n)'}</M>. Pha 2 gồm{' '}
            <M>{'n - 1'}</M> lần vun gốc, mỗi lần <M>{'O(\\log n)'}</M>: tổng <M>{'O(n \\log n)'}</M> trong mọi trường hợp, không có ca xấu như sắp xếp nhanh. Bộ nhớ thêm <M>{'O(1)'}</M>.
          </p>
          <ul>
            <li>C++: thực tế chậm hơn std::sort khoảng 2 lần vì truy cập bộ nhớ nhảy cóc (nút và con ở xa nhau trong mảng).</li>
            <li>Python: tự cài vẫn chạy kịp với n = 2·10^5 nhưng gần 1 giây (xem số đo); khi chỉ cần sắp, dùng list.sort().</li>
            <li>Python: module heapq có sẵn heapify (dựng min-heap O(n)) và heappop.</li>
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
            Heap chính là cấu trúc bên dưới hàng đợi ưu tiên (priority_queue trong C++, heapq trong Python, bài F6). Thêm phần tử thì đặt ở cuối rồi <b>vun lên</b> (đổi với cha khi lớn hơn
            cha); lấy phần tử lớn nhất thì làm đúng như pha 2.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đổi với con trái thay vì con lớn hơn"
          why={<p>Nếu con phải lớn hơn, sau khi đổi với con trái, con phải lớn hơn cha mới: sai tính chất heap.</p>}
          wrong={'int c = 2 * i + 1;\nif (a[c] > a[i]) swap(a[i], a[c]);'}
          right={'int c = 2 * i + 1;\nif (c + 1 < n && a[c + 1] > a[c]) c++;\nif (a[c] > a[i]) swap(a[i], a[c]);'}
        />
        <Mistake
          title="2. Quên kiểm tra con phải có tồn tại"
          why={<p>Nút có đúng một con (con trái là phần tử cuối): a[c + 1] nằm ngoài heap, có thể là phần tử đã sắp ở pha 2, kéo nó trở lại heap.</p>}
          wrong={'if (a[c + 1] > a[c]) c++;'}
          right={'if (c + 1 < n && a[c + 1] > a[c]) c++;'}
        />
        <Mistake
          title="3. Dựng heap từ nút 0 trở xuống"
          why={<p>Vun nút 0 trước khi các cây con là heap: phần tử lớn nằm sâu bên dưới không được đưa lên gốc.</p>}
          wrong={'for (int i = 0; i < n / 2; i++) siftDown(a, i, n);'}
          right={'for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, i, n);'}
        />
        <Mistake
          title="4. Vun pha 2 với kích thước cũ"
          why={<p>Sau khi đổi gốc về ô end, heap chỉ còn a[0..end). Vun với kích thước n kéo phần tử vừa chốt trở lại.</p>}
          wrong={'swap(a[0], a[end]);\nsiftDown(a, 0, n);'}
          right={'swap(a[0], a[end]);\nsiftDown(a, 0, end);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Liên tục lấy ra phần tử lớn nhất (nhỏ nhất) trong khi còn thêm phần tử mới: heap, hàng đợi ưu tiên.</li>
            <li>Chỉ cần k phần tử lớn nhất trong n phần tử: dựng heap O(n) rồi lấy k lần, O(n + k log n).</li>
            <li>Cần sắp xếp O(n log n) chắc chắn trong mọi trường hợp với O(1) bộ nhớ thêm.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Kiểm tra heap',
              level: 'dễ',
              statement: <p>Cho mảng n ≤ 10^5 phần tử. Mảng có phải max-heap không?</p>,
              hints: [<>Chỉ cần kiểm tra mỗi nút với cha của nó.</>],
              solution: <p>Đúng khi a[⌊(i − 1)/2⌋] ≥ a[i] với mọi i ≥ 1. O(n).</p>,
            },
            {
              title: 'k số lớn nhất',
              level: 'trung bình',
              statement: <p>Cho n ≤ 10^6 số và k ≤ 100. In k số lớn nhất theo thứ tự giảm dần.</p>,
              hints: [<>Dựng max-heap rồi lấy gốc k lần.</>, <>Hoặc giữ min-heap cỡ k, gặp số lớn hơn gốc thì thay gốc.</>],
              solution: <p>Cách 1: O(n + k log n). Cách 2: O(n log k), chỉ cần O(k) bộ nhớ, đọc dữ liệu một lượt.</p>,
            },
            {
              title: 'Ghép dây',
              level: 'khó',
              statement: <p>Có n ≤ 10^5 sợi dây. Ghép hai sợi độ dài x, y tốn x + y và được sợi dài x + y. Tìm chi phí nhỏ nhất để ghép tất cả thành một sợi.</p>,
              hints: [<>Luôn ghép hai sợi ngắn nhất (tham lam, giống mã Huffman bài D8).</>, <>Cần lấy hai phần tử nhỏ nhất và thêm phần tử mới liên tục: min-heap.</>],
              solution: <p>Dùng min-heap: lấy hai phần tử nhỏ nhất, cộng chi phí, đẩy tổng vào lại. n − 1 lần, O(n log n). Chi phí có thể tới 10^14: dùng long long.</p>,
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
