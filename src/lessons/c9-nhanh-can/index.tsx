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
        <Problem name="Người giao hàng" file={meta.problemFile}>
          <p>
            Có n thành phố, đi từ i tới j tốn <M>{'c_{ij}'}</M> (có thể khác <M>{'c_{ji}'}</M>). Người giao hàng xuất phát ở thành phố 1, phải ghé mỗi thành phố khác đúng một lần rồi quay về 1.
            Tìm tổng chi phí nhỏ nhất.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng đầu n, sau đó n dòng, dòng i gồm <M>{'c_{i1}, \\dots, c_{in}'}</M> (<M>{'c_{ii} = 0'}</M>). <b>Kết quả ra:</b> chi phí nhỏ nhất. <b>Ràng buộc:</b>{' '}
            <M>{'1 \\le n \\le 12'}</M>, <M>{'0 \\le c_{ij} \\le 10^6'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Vét cạn thử mọi thứ tự của n − 1 thành phố: (n − 1)! hành trình, với n = 12 là gần 40 triệu. <b>Nhánh cận</b> (branch and bound) vẫn duyệt cây quay lui như bài C4, nhưng tại mỗi
            nút tính một <b>cận dưới</b>: số mà mọi hành trình hoàn chỉnh đi qua nút đó không thể rẻ hơn. Nếu cận dưới ≥ kết quả tốt nhất đã tìm được, cả cây con bị bỏ.
          </p>
          <p>Cận dùng trong bài: từ đây còn phải rời thành phố đang đứng u một lần và rời mỗi thành phố chưa thăm đúng một lần, mỗi lần tốn ít nhất cạnh ra rẻ nhất của thành phố đó:</p>
          <MB>{'\\text{cận} = \\text{chi phí đã đi} + \\text{minOut}[u] + \\sum_{v \\text{ chưa thăm}} \\text{minOut}[v]'}</MB>
          <p>
            Hai yếu tố quyết định tốc độ: cận càng <b>chặt</b> (gần chi phí thật) càng cắt nhiều, và tìm được kết quả tốt <b>sớm</b> thì các nút sau bị cắt sớm. Tổng minOut của các thành
            phố chưa thăm được mang theo trong tham số restMin, nên tính cận chỉ tốn O(1).
          </p>
          <p>
            <b>Cái túi bằng nhánh cận.</b> Cùng khuôn đó cho bài tìm max: sắp vật theo giá/khối lượng giảm dần, mỗi nút quyết định lấy hay bỏ một vật. Cận <b>trên</b> là giá trị đã lấy cộng
            với giá trị tham lam của túi phân số cho phần sức chứa còn lại (được cắt một phần vật cuối). Cận trên ≤ kết quả tốt nhất thì cắt.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Cột min là minOut. Ở bước cắt, các ô min được cộng vào cận sáng lên. Chuyển "Cách duyệt" sang vét cạn để so số nút.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['di', 've-dau', 'cap-nhat', 'cat']} cols={['đường đi', 'chi phí', 'cận dưới', 'tốt nhất']} caption="Ví dụ 2 (3 thành phố)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mọi hành trình hoàn chỉnh đi qua nút có đường dở kết thúc ở u gồm: phần đã đi, một cạnh rời u, và một cạnh rời mỗi thành phố chưa thăm (cạnh rời thành phố cuối là cạnh về 1). Mỗi
            cạnh rời x tốn ít nhất minOut[x], nên chi phí của nó ≥ cận. Nếu cận ≥ best, không hành trình nào trong cây con rẻ hơn best: cắt không làm mất đáp án.
          </p>
          <p>Các nút không bị cắt được duyệt như vét cạn, nên hành trình tối ưu (nếu chưa tìm được) luôn nằm trong phần cây còn lại.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Xấu nhất vẫn là <M>{'O((n-1)!)'}</M> nút: nhánh cận không đổi độ phức tạp lý thuyết, chỉ cắt bớt cây trong thực tế. Bộ lớn nhất cố ý làm cận yếu: mỗi cặp thành phố có cạnh giá 1
            qua lại nên tổng minOut rất nhỏ, trong khi hành trình thật phải dùng nhiều cạnh đắt; Python mất gần một giây ở bộ này. Bài nào cần chắc chắn chạy kịp với n tới 20 thì dùng quy hoạch động bitmask <M>{'O(2^n n^2)'}</M>{' '}
            (bài E12).
          </p>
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
            Thứ tự thử cũng quan trọng: thử thành phố gần trước (sắp các cạnh ra của u tăng dần) thường cho kết quả tốt sớm hơn. Có thể khởi tạo best bằng một hành trình tham lam "đi tới thành
            phố gần nhất" để cắt ngay từ đầu.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cận không hợp lệ (lớn hơn chi phí thật)"
          why={<p>Dùng cạnh ra lớn nhất, hoặc cộng thêm cả minOut của thành phố 1, làm cận vượt chi phí thật của vài hành trình: có thể cắt mất đáp án.</p>}
          wrong={'bound = cost + maxOut[u] + restMax;'}
          right={'bound = cost + minOut[u] + restMin;  // mỗi số hạng ≤ chi phí thật'}
        />
        <Mistake
          title="2. Quên cạnh quay về thành phố 1"
          why={<p>Đề hỏi hành trình khép kín; thiếu cạnh về làm kết quả nhỏ hơn đáp án.</p>}
          wrong={'if (k == n) best = min(best, cost);'}
          right={'if (k == n) best = min(best, cost + c[u][0]);'}
        />
        <Mistake
          title="3. Khởi tạo best bằng một số không đủ lớn"
          why={<p>Chi phí có thể tới 12 · 10^6. Khởi tạo best = 10^6 làm mọi nhánh bị cắt ngay, in ra 10^6.</p>}
          wrong={'long long best = 1000000;'}
          right={'long long best = LLONG_MAX;'}
        />
        <Mistake
          title="4. Cập nhật restMin sai khi quay lui"
          why={<p>Sửa một biến toàn cục rồi quên cộng lại khi quay lui làm cận của các nhánh sau sai. Truyền qua tham số thì không cần hoàn tác.</p>}
          wrong={'restMin -= minOut[v];\ngo(k + 1, v, ...);'}
          right={'go(k + 1, v, cost + c[u][v], restMin - minOut[v]);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Bài tối ưu (min/max) với n nhỏ (≤ 15–20) mà không thấy cấu trúc QHĐ hay tham lam.</li>
            <li>Ước lượng được nhanh "tốt nhất có thể" của phần còn lại: bỏ bớt ràng buộc (cho lấy một phần vật, cho mỗi thành phố tự chọn cạnh rẻ nhất).</li>
            <li>Đề thi cho n tới khoảng 20 cho bài NP-khó: thường là nhánh cận hoặc QHĐ bitmask, có subtask cho vét cạn.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Cái túi nhánh cận',
              level: 'dễ',
              statement: <p>n ≤ 40 vật, sức chứa W ≤ 10^9. Tìm tổng giá trị lớn nhất.</p>,
              hints: [<>W lớn nên không QHĐ theo W được. Sắp theo giá/khối lượng, cận trên bằng túi phân số.</>],
              solution: <p>Quay lui lấy/bỏ từng vật theo thứ tự đã sắp, nhánh "lấy" thử trước. Cận trên ≤ best thì cắt. Nhánh cận chạy rất nhanh với dữ liệu thường gặp; xấu nhất dùng gặp nhau ở giữa (B14).</p>,
            },
            {
              title: 'Cận chặt hơn cho TSP',
              level: 'trung bình',
              statement: <p>Thêm vào cận cạnh vào rẻ nhất: mỗi thành phố chưa thăm còn phải được đi vào một lần. Lấy max của hai cận.</p>,
              hints: [<>Cận theo cạnh vào: cost + Σ minIn[v] với v chưa thăm, cộng minIn[1] cho cạnh về.</>],
              solution: <p>Cả hai đều hợp lệ nên max của chúng cũng hợp lệ và chặt hơn. Đếm số nút trước và sau để thấy khác biệt.</p>,
            },
            {
              title: 'Phân công',
              level: 'khó',
              statement: <p>n ≤ 15 người, n việc, người i làm việc j tốn a[i][j]. Mỗi người một việc. Tìm tổng chi phí nhỏ nhất.</p>,
              hints: [<>Cận: chi phí đã giao + với mỗi người chưa giao, chi phí nhỏ nhất của họ trên các việc chưa giao.</>],
              solution: <p>Nhánh cận theo người, thử việc rẻ trước. Lời giải chắc chắn hơn: QHĐ bitmask O(2^n · n) (E12).</p>,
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
