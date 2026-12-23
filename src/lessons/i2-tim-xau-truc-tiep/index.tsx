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
        <Problem name="Tìm mẫu gen" file={meta.problemFile}>
          <p>
            Phòng thí nghiệm có một chuỗi gen T và một đoạn mẫu P, cả hai chỉ gồm các ký tự A, C, G, T. Hãy tìm mọi vị trí i (đánh số từ 1) mà đoạn T dài |P| bắt đầu tại i trùng khớp với P. Các lần
            xuất hiện được phép chồng lên nhau.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là T, dòng 2 là P. <b>Kết quả ra:</b> dòng 1 là số lần xuất hiện k; nếu k &gt; 0 thì dòng 2 là k vị trí theo thứ tự tăng dần.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ |T| ≤ 10<sup>4</sup>, 1 ≤ |P| ≤ 100 (P có thể dài hơn T).
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Hãy hình dung P viết trên một mảnh giấy, đặt dưới T rồi kéo sang phải từng ô một:</p>
          <ul>
            <li>
              <b>Đặt:</b> P[0] thẳng hàng với T[i], với i = 0, 1, …, n − m.
            </li>
            <li>
              <b>So:</b> so T[i + j] với P[j] cho j = 0, 1, … Lệch ở đâu thì dừng ở đó.
            </li>
            <li>
              <b>Khớp:</b> so hết m ký tự mà không lệch thì ghi vị trí i + 1.
            </li>
          </ul>
          <p>Không cần mẹo gì: thử hết mọi chỗ có thể. Đây là mốc để so với các thuật toán nhanh hơn (băm, KMP, Z) ở các bài sau.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['so', 'khop']} cols={['i', 'j', 'vị trí', 'đã tìm']} caption="Ví dụ 1: j là số ký tự khớp trước khi lệch; j = 3 là khớp trọn" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mỗi lần xuất hiện bắt đầu ở một vị trí i nào đó trong 0..n − m, và vòng ngoài đi qua tất cả các vị trí này. Ở mỗi vị trí, vòng trong chỉ dừng sớm khi tìm được một cặp ký tự khác nhau, mà
            một cặp khác nhau là đủ để kết luận không khớp. Vậy vị trí được ghi khi và chỉ khi đoạn T tại đó bằng P. Vì i tăng dần nên danh sách vị trí đã sắp xếp sẵn.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Có n − m + 1 vị trí, mỗi vị trí tối đa m phép so sánh: O(n · m). Trường hợp xấu nhất là T = AAA…A, P = AA…AC: chỗ nào cũng khớp m − 1 ký tự rồi mới lệch. Với giới hạn đề bài, đó là khoảng
            10
            <sup>6</sup> phép so sánh, chạy rất nhanh. Khi n và m cùng lên 10
            <sup>5</sup> (10<sup>10</sup> phép so sánh) thì phải dùng KMP hoặc hàm Z (O(n + m)).
          </p>
          <p>Trên dữ liệu ngẫu nhiên, đa số vị trí lệch ngay ký tự đầu, nên cách này chạy gần O(n) trong thực tế.</p>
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
            Thư viện có sẵn <code>t.find(p, from)</code> (C++) và <code>t.find(p, start)</code> (Python). Muốn tìm tất cả, gọi lại với vị trí bắt đầu là lần tìm trước + 1 (không phải + m, nếu muốn đếm
            cả lần chồng nhau). Tự viết vòng lặp vẫn nên làm một lần để hiểu nó tốn bao nhiêu.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cho i chạy đến n − 1"
          why={<p>Khi i &gt; n − m, T[i + j] đọc ra ngoài xâu: C++ có thể trả rác hoặc lỗi chạy, Python ném IndexError.</p>}
          wrong={'for (int i = 0; i < n; i++)'}
          right={'for (int i = 0; i + m <= n; i++)'}
        />
        <Mistake
          title="2. Dùng n − m với size_t"
          why={<p>t.size() là số không dấu: khi m &gt; n, phép trừ quay vòng thành số khổng lồ và vòng lặp chạy ra ngoài xâu.</p>}
          wrong={'for (size_t i = 0; i <= t.size() - p.size(); i++)'}
          right={'int n = t.size(), m = p.size();\nfor (int i = 0; i + m <= n; i++)'}
        />
        <Mistake
          title="3. Nhảy m ô sau khi khớp"
          why={<p>Bỏ sót các lần xuất hiện chồng nhau: T = "AAAA", P = "AA" chỉ đếm được 2 thay vì 3.</p>}
          wrong={'pos = t.find(p, pos + p.size());'}
          right={'pos = t.find(p, pos + 1);'}
        />
        <Mistake title="4. In vị trí đếm từ 0" why={<p>Đề đánh số từ 1; chỉ số trong code đếm từ 0.</p>} wrong={'pos.push_back(i);'} right={'pos.push_back(i + 1);'} />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>
              Đề hỏi "xâu P xuất hiện ở đâu, bao nhiêu lần trong T" và n · m chỉ cỡ 10<sup>7</sup> trở xuống: thử mọi vị trí là đủ.
            </li>
            <li>Cần so một đoạn với một mẫu cố định nhiều lần: vòng trong so từ trái, dừng ở ký tự lệch đầu tiên.</li>
            <li>
              n và m đều lớn (10<sup>5</sup> trở lên): chuyển sang băm, KMP hoặc hàm Z.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Không chồng nhau',
              level: 'dễ',
              statement: <p>Đếm số lần xuất hiện của P trong T nếu các lần được chọn không được chồng lên nhau (chọn nhiều nhất).</p>,
              hints: [<>Khớp ở i thì vị trí tiếp theo được xét là i + m.</>],
              solution: <p>Duyệt i tăng dần; khớp thì đếm và nhảy i += m, không khớp thì i += 1. Chọn lần sớm nhất luôn không thiệt.</p>,
            },
            {
              title: 'Khớp sai một chỗ',
              level: 'trung bình',
              statement: <p>Đếm số vị trí mà đoạn T tại đó khác P ở tối đa một ký tự.</p>,
              hints: [<>Vòng trong không dừng ở lần lệch đầu tiên mà ở lần lệch thứ hai.</>],
              solution: <p>Ở mỗi vị trí đếm số ký tự lệch, dừng khi đã lệch 2. Vẫn O(n · m).</p>,
            },
            {
              title: 'Mẫu có dấu ?',
              level: 'trung bình',
              statement: <p>P có thể chứa ký tự "?" khớp với mọi ký tự. Tìm mọi vị trí xuất hiện.</p>,
              hints: [<>Chỉ sửa điều kiện so sánh trong vòng trong.</>],
              solution: <p>Đổi điều kiện thành P[j] == '?' || T[i + j] == P[j]. Các thuật toán như KMP khó áp dụng ở đây, còn cách trực tiếp vẫn dùng được.</p>,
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
