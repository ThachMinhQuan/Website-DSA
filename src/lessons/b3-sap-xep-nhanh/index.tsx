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
        <Problem name="Sắp xếp nhanh" file={meta.problemFile}>
          <p>
            Cho dãy <M>{'a_1, \\dots, a_n'}</M> và số <M>{'k'}</M>. In dãy sau khi sắp tăng dần, rồi in phần tử nhỏ thứ <M>{'k'}</M> của dãy (phần tử đứng ở vị trí <M>{'k'}</M> sau khi
            sắp).
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n'}</M> và <M>{'k'}</M>; dòng 2 gồm <M>{'n'}</M> số nguyên.
          </p>
          <p>
            <b>Kết quả ra:</b> dòng 1 là dãy đã sắp; dòng 2 là phần tử nhỏ thứ <M>{'k'}</M>.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le k \\le n \\le 10^5'}</M>; <M>{'|a_i| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Sắp xếp trộn (B2) chia theo <b>vị trí</b> rồi mới làm việc khi trộn. Sắp xếp nhanh làm ngược lại: làm việc trước, chia theo <b>giá trị</b>.
          </p>
          <ul>
            <li>
              <b>Phân hoạch.</b> Chọn một giá trị chốt <M>{'p'}</M> trong đoạn. Dồn các phần tử nhỏ hơn hoặc bằng p sang trái, lớn hơn hoặc bằng p sang phải.
            </li>
            <li>
              <b>Đệ quy.</b> Sắp riêng hai phía. Không cần trộn: mọi phần tử bên trái đã không lớn hơn mọi phần tử bên phải.
            </li>
          </ul>
          <p>
            <b>Phân hoạch Hoare.</b> Con trỏ <M>{'i'}</M> đi từ trái, dừng ở phần tử <M>{'\\ge p'}</M>; con trỏ <M>{'j'}</M> đi từ phải, dừng ở phần tử <M>{'\\le p'}</M>. Hai phần tử đó đang
            nằm sai phía, đổi chỗ chúng rồi đi tiếp, cho tới khi <M>{'i > j'}</M>.
          </p>
          <p>
            <b>Tìm phần tử thứ k (quickselect).</b> Sau một lần phân hoạch, ta biết vị trí k nằm ở phía nào. Chỉ cần đi tiếp vào phía đó, bỏ hẳn phía kia: không cần sắp cả dãy.
          </p>
          <MB>{'n + \\tfrac{n}{2} + \\tfrac{n}{4} + \\cdots \\approx 2n \\text{ phép so sánh (trung bình)}'}</MB>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Ngoặc phía trên mảng cho thấy phần đã chắc chắn ≤ p (bên trái i) và ≥ p (bên phải j). Ô viền đôi là ô đã đúng vị trí cuối cùng. Thử bộ "Đã sắp, chốt đầu" để thấy độ sâu đệ quy tăng
          tới n, rồi đổi lại chốt giữa.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Sắp 5 3 8 1 9 2 7 4 với chốt giữa, chỉ ghi kết quả mỗi lần phân hoạch (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input={'5 3 8 1 9 2 7 4'} opts={{ mode: 'sort', pivot: 'mid' }} anchors={['chia-xong']} cols={['l', 'r', 'p', 'i', 'j']} caption="Mỗi dòng là một lần phân hoạch đoạn [l, r]" />
        <p className="prose-ctq">Tìm phần tử nhỏ thứ 3 trên cùng dãy: chỉ đi vào phía chứa vị trí k = 2.</p>
        <HandTrace def={sim} input={'5 3 8 1 9 2 7 4\n3'} opts={{ mode: 'select', pivot: 'mid' }} anchors={['k-thu-hep', 'k-giua']} cols={['l', 'r']} caption="Vùng tìm [l, r] sau mỗi lần phân hoạch" />
        <p className="prose-ctq">
          Lần cuối, ô 2 nằm giữa j và i nên đã đúng chỗ: đáp án 3. Với dãy đã sắp 1 … 12, chốt giữa cần 3 tầng đệ quy và 39 phép so sánh; chốt đầu cần 11 tầng và 88 phép so sánh.
        </p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến của phân hoạch.</b> Luôn có <M>{'a[l..i-1] \\le p'}</M> và <M>{'a[j+1..r] \\ge p'}</M>. Lúc đầu cả hai rỗng. i chỉ bước qua phần tử &lt; p, j chỉ bước qua phần tử
            &gt; p, và sau khi đổi thì a[i] ≤ p, a[j] ≥ p, nên tiến i, lùi j vẫn giữ bất biến. Khi i &gt; j, mọi ô đều thuộc ít nhất một phía.
          </p>
          <p>
            <b>Không chạy ra ngoài mảng.</b> Lần đầu, chốt p nằm trong đoạn nên i và j dừng muộn nhất ở ô chứa p. Các lần sau, i dừng muộn nhất ở ô j cũ (vừa nhận phần tử ≥ p qua phép đổi),
            j tương tự.
          </p>
          <p>
            <b>Đệ quy dừng.</b> Mỗi lần phân hoạch có ít nhất một phép đổi hoặc i, j vượt nhau ngay, nên hai phần [l, j] và [i, r] đều ngắn hơn [l, r] (j &lt; r và i &gt; l).
          </p>
          <p>
            <b>Quickselect.</b> Sau phân hoạch, phần tử ở vị trí k của dãy đã sắp phải nằm ở phía chứa k: mọi phần tử bên trái ≤ mọi phần tử bên phải, nên thứ tự giữa hai phía không đổi khi
            sắp tiếp.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Nếu chốt chia đoạn thành hai phần cỡ nhau: <M>{'T(n) = 2T(n/2) + O(n) = O(n \\log n)'}</M>. Nếu chốt luôn là phần tử nhỏ nhất (hoặc lớn nhất):{' '}
            <M>{'T(n) = T(n-1) + O(n) = O(n^2)'}</M>, đệ quy sâu n tầng. Chốt giữa tránh được ca xấu với dãy đã sắp; chốt ngẫu nhiên cho kỳ vọng <M>{'O(n \\log n)'}</M> với mọi dữ liệu.
          </p>
          <p>
            Quickselect trung bình <M>{'O(n)'}</M>, xấu nhất <M>{'O(n^2)'}</M>. Bộ nhớ: ngăn xếp đệ quy <M>{'O(\\log n)'}</M> trung bình.
          </p>
          <ul>
            <li>C++: std::sort dùng introsort (sắp nhanh, chuyển sang sắp vun đống khi đệ quy quá sâu), luôn O(n log n). std::nth_element là quickselect có sẵn.</li>
            <li>Python: tự cài sắp xếp nhanh chậm hơn list.sort() hàng chục lần; ở đây cài để thấy thuật toán (xem số đo).</li>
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
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Đề có thể cố tình đưa dữ liệu làm hỏng chốt giữa. Khi đó chọn chốt ngẫu nhiên: <code>p = a[l + rng() % (r - l + 1)]</code> với <code>mt19937 rng(time(0))</code>.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Lưu vị trí chốt thay vì giá trị chốt"
          why={<p>Phép đổi chỗ có thể dời chính phần tử chốt đi nơi khác. So sánh với a[mid] lúc sau là so với một giá trị khác.</p>}
          wrong={'int mid = (l + r) / 2;\nwhile (a[i] < a[mid]) i++;'}
          right={'long long p = a[(l + r) / 2];\nwhile (a[i] < p) i++;'}
        />
        <Mistake
          title="2. Dùng ≤ trong vòng tiến i"
          why={<p>Với dãy toàn số bằng nhau, a[i] ≤ p luôn đúng nên i chạy ra ngoài mảng. Phải dừng ở phần tử bằng chốt.</p>}
          wrong={'while (a[i] <= p) i++;\nwhile (a[j] >= p) j--;'}
          right={'while (a[i] < p) i++;\nwhile (a[j] > p) j--;'}
        />
        <Mistake
          title="3. Đệ quy với [l, i] và [i + 1, r]"
          why={<p>Khi phân hoạch xong, ranh giới là j và i (j &lt; i), không phải một chỉ số duy nhất. Dùng sai ranh giới có thể gọi lại đúng đoạn [l, r], đệ quy mãi.</p>}
          wrong={'quickSort(a, l, i);\nquickSort(a, i + 1, r);'}
          right={'quickSort(a, l, j);\nquickSort(a, i, r);'}
        />
        <Mistake
          title="4. Chốt là phần tử đầu đoạn"
          why={<p>Dãy đã sắp hoặc sắp ngược (rất hay gặp trong test) khiến mỗi lần chỉ tách ra 1 phần tử: O(n²) và đệ quy sâu n, tràn ngăn xếp với n = 10^5.</p>}
          wrong={'long long p = a[l];'}
          right={'long long p = a[l + (r - l) / 2];  // hoặc chốt ngẫu nhiên'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Cần phần tử nhỏ thứ k, trung vị, hoặc k phần tử nhỏ nhất (không cần thứ tự) với n lớn: quickselect, std::nth_element.</li>
            <li>Chia dãy thành phần "nhỏ" và phần "lớn" quanh một ngưỡng tại chỗ, không tốn thêm bộ nhớ: phân hoạch.</li>
            <li>Đề có giới hạn bộ nhớ chặt: sắp xếp nhanh chỉ cần O(log n) ngăn xếp, không cần mảng tạm như sắp xếp trộn.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Trung vị',
              level: 'dễ',
              statement: <p>Cho n lẻ, n ≤ 10^6. In trung vị của dãy.</p>,
              hints: [<>Trung vị là phần tử nhỏ thứ (n + 1)/2.</>],
              solution: <p>Quickselect với k = (n + 1)/2, trung bình O(n). Trong C++: nth_element(a.begin(), a.begin() + n/2, a.end()).</p>,
            },
            {
              title: 'Cờ ba màu',
              level: 'trung bình',
              statement: <p>Dãy chỉ gồm các số 0, 1, 2 (n ≤ 10^6). Sắp lại tại chỗ, một lần duyệt, không dùng mảng đếm.</p>,
              hints: [<>Phân hoạch thành ba vùng: &lt; 1, = 1, &gt; 1.</>, <>Ba con trỏ lo, mid, hi.</>],
              solution: <p>Giữ a[0..lo) = 0, a[lo..mid) = 1, a(hi..n) = 2. Xét a[mid]: 0 thì đổi với a[lo], lo++, mid++; 1 thì mid++; 2 thì đổi với a[hi], hi−−. O(n).</p>,
            },
            {
              title: 'k điểm gần gốc nhất',
              level: 'khó',
              statement: <p>Cho n ≤ 10^6 điểm trên mặt phẳng và k. In k điểm gần gốc tọa độ nhất (thứ tự tùy ý).</p>,
              hints: [<>So sánh bình phương khoảng cách x² + y², không cần căn.</>],
              solution: <p>Quickselect theo khoảng cách với vị trí k − 1, rồi in k phần tử đầu: trung bình O(n), nhanh hơn sắp cả dãy O(n log n).</p>,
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
