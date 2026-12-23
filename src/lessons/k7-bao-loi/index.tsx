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
        <Problem name="Hàng rào" file={meta.problemFile}>
          <p>
            Trên bãi đất có n cọc (một số cọc có thể trùng vị trí). Người ta căng một sợi dây kín ôm sát quanh mọi cọc. Hãy in số cọc mà dây đổi hướng tại đó (đỉnh của bao lồi, không tính cọc nằm giữa một đoạn thẳng
            của dây), các đỉnh theo chiều ngược kim đồng hồ bắt đầu từ cọc có x nhỏ nhất (nếu hoà thì y nhỏ nhất), và diện tích phần đất bên trong dây.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n; n dòng sau là toạ độ cọc. <b>Kết quả ra:</b> số đỉnh h; h dòng toạ độ đỉnh; dòng cuối là diện tích (số nguyên hoặc phần nguyên kèm <code>.5</code>).
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>5</sup>; |toạ độ| ≤ 10<sup>6</sup>. Nếu mọi cọc thẳng hàng, bao là đoạn nối hai cọc ngoài cùng (h = 2) hoặc một điểm (h = 1).
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Đi dọc biên bao lồi ngược chiều kim đồng hồ thì ở mỗi đỉnh luôn rẽ trái (K2). Chuỗi đơn điệu (thuật toán Andrew) dựa đúng vào điều đó:</p>
          <ul>
            <li>
              Sắp các điểm theo (x, y). Điểm trái nhất và phải nhất chắc chắn thuộc bao, chia bao thành <b>nửa dưới</b> (đi từ trái sang phải) và <b>nửa trên</b> (đi từ phải về trái).
            </li>
            <li>
              Dựng nửa dưới bằng một ngăn xếp: lần lượt xét từng điểm; chừng nào hai đỉnh cuối và điểm mới <b>không rẽ trái</b> thì bỏ đỉnh cuối; rồi đẩy điểm mới vào.
            </li>
            <li>Làm y hệt với dãy đảo ngược để có nửa trên. Nối hai nửa, bỏ hai điểm đầu–cuối bị lặp.</li>
          </ul>
          <p>Thuật toán Graham cũng dùng ngăn xếp như vậy, chỉ khác bước đầu: sắp theo góc quanh điểm thấp nhất (K8) thay vì theo x. Chuỗi đơn điệu chỉ cần so sánh toạ độ nên dễ cài và ít lỗi hơn.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['bo', 'them']} cols={['lượt', 'điểm mới', 'tích có hướng', 'cỡ ngăn xếp']} caption="Ví dụ 1: mỗi lần bỏ hoặc thêm một đỉnh" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> sau khi xét k điểm đầu (theo x), ngăn xếp là nửa dưới của bao lồi của k điểm đó. Thêm điểm k + 1 (x lớn nhất cho tới lúc này): nó chắc chắn thuộc nửa dưới mới. Một đỉnh cũ v bị loại khỏi nửa
            dưới khi và chỉ khi v nằm trên hoặc phía trên đoạn nối đỉnh trước nó với điểm mới, tức ba điểm không rẽ trái. Các đỉnh bên dưới v trong ngăn xếp vẫn rẽ trái với nhau nên dừng bỏ đúng lúc.
          </p>
          <p>
            <b>Ghép hai nửa:</b> nửa dưới đi từ điểm trái nhất tới phải nhất, nửa trên đi ngược lại, cả hai rẽ trái; nối lại là một đa giác lồi ngược chiều kim đồng hồ chứa mọi điểm.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Sắp xếp O(n log n). Mỗi lượt, mỗi điểm được đẩy vào một lần và bị bỏ tối đa một lần: O(n). Tổng O(n log n) thời gian, O(n) bộ nhớ.</p>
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
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Muốn giữ cả điểm thẳng hàng trên cạnh bao, đổi <code>&lt;= 0</code> thành <code>&lt; 0</code>, nhưng khi đó phải xử lý riêng trường hợp mọi điểm thẳng hàng (nửa trên sẽ lặp lại nửa dưới).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên bỏ điểm trùng"
          why={<p>Hai điểm trùng cho tích có hướng 0 và có thể làm ngăn xếp chứa cùng một điểm hai lần, in thừa đỉnh.</p>}
          wrong={'sort(p.begin(), p.end());'}
          right={'sort(p.begin(), p.end());\np.erase(unique(p.begin(), p.end()), p.end());'}
        />
        <Mistake
          title="2. Điều kiện while kiểm tra cỡ cả ngăn xếp"
          why={<p>Ở lượt trên, nếu so h.size() ≥ 2 thay vì ≥ start + 2, vòng while sẽ ăn vào nửa dưới đã xong.</p>}
          wrong={'while (h.size() >= 2 && cross(...) <= 0)'}
          right={'while (h.size() >= start + 2 && cross(...) <= 0)'}
        />
        <Mistake
          title="3. Không bỏ điểm cuối mỗi nửa"
          why={<p>Điểm phải nhất là cuối nửa dưới và đầu nửa trên; điểm trái nhất là cuối nửa trên và đầu nửa dưới. Không bỏ thì in mỗi điểm hai lần.</p>}
          wrong={'// nối luôn hai nửa'}
          right={'h.pop_back();  // sau mỗi lượt'}
        />
        <Mistake
          title="4. Tính diện tích bằng double"
          why={<p>Diện tích tới 4·10<sup>12</sup>, cout double mặc định in dạng khoa học. 2S luôn nguyên: in bằng số nguyên như K5.</p>}
          wrong={'cout << s2 / 2.0;'}
          right={'cout << s2 / 2 << (s2 % 2 ? ".5" : "");'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Dây bao, hàng rào ngắn nhất, đa giác lồi nhỏ nhất chứa mọi điểm.</li>
            <li>Bài hỏi cặp điểm xa nhất, hình chữ nhật bao nhỏ nhất: dựng bao lồi trước, rồi thước kẹp xoay (K11).</li>
            <li>QHĐ có dạng min(a·x + b): bao lồi các đường thẳng (E23) dùng cùng ý tưởng ngăn xếp bỏ phần tử sai hướng.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chu vi hàng rào',
              level: 'dễ',
              statement: <p>Như bài chính, in chu vi bao lồi với 2 chữ số sau dấu phẩy.</p>,
              hints: [<>Cộng độ dài các cạnh, dùng hypot hoặc sqrt bằng double.</>],
              solution: <p>Dựng bao như trên, cộng √(dx² + dy²) các cạnh kể cả cạnh khép kín. O(n log n).</p>,
            },
            {
              title: 'Lột vỏ hành',
              level: 'trung bình',
              statement: <p>Lặp lại: dựng bao lồi, xoá mọi điểm trên bao (kể cả điểm giữa cạnh). Hỏi bao nhiêu lớp tới khi hết điểm (n ≤ 2000).</p>,
              hints: [<>Mỗi lớp dùng điều kiện &lt; 0 để lấy cả điểm thẳng hàng trên cạnh.</>],
              solution: <p>Tối đa n lớp, mỗi lớp O(n) sau khi đã sắp một lần. O(n²).</p>,
            },
            {
              title: 'Điểm thêm vào bao',
              level: 'khó',
              statement: <p>Điểm được thêm lần lượt; sau mỗi lần thêm in diện tích bao lồi hiện tại (q ≤ 10<sup>5</sup>).</p>,
              hints: [<>Giữ nửa trên và nửa dưới trong set theo x. Điểm mới ngoài bao thì xoá các đỉnh không còn rẽ trái về hai phía.</>],
              solution: <p>Mỗi điểm được thêm và xoá tối đa một lần, cập nhật diện tích bằng các tam giác thay đổi. O(q log q) tổng.</p>,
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
