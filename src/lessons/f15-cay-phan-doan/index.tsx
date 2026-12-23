import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Snapshot, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import pyFast from './code_bottomup.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';


function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Tổng đoạn có sửa" file={meta.problemFile}>
          <p>
            Cho dãy <M>{'a_1, a_2, \\dots, a_n'}</M> và <M>{'q'}</M> truy vấn thuộc hai loại:
          </p>
          <ul>
            <li>
              <code>1 i v</code>: gán <M>{'a_i = v'}</M>.
            </li>
            <li>
              <code>2 l r</code>: in tổng <M>{'a_l + a_{l+1} + \\dots + a_r'}</M>.
            </li>
          </ul>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 gồm <M>{'n, q'}</M>; dòng 2 gồm <M>{'n'}</M> số <M>{'a_i'}</M>; <M>{'q'}</M> dòng sau, mỗi dòng một truy vấn.
          </p>
          <p>
            <b>Kết quả ra:</b> với mỗi truy vấn loại 2, in tổng trên một dòng.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n, q \\le 2 \\cdot 10^5'}</M>; <M>{'|a_i|, |v| \\le 10^9'}</M>; <M>{'1 \\le l \\le r \\le n'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p>Ví dụ 1: tổng a[2..5] = −1 + 5 + 3 + 0 = 7. Sau khi gán a[3] = −2, tổng a[2..5] = 0 và tổng cả dãy bằng 6.</p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Hai cách quen thuộc, mỗi cách nhanh một nửa:</p>
          <ul>
            <li>
              Cộng trực tiếp: gán <M>{'O(1)'}</M>, hỏi <M>{'O(n)'}</M>. Cả bài <M>{'O(nq) = 4 \\cdot 10^{10}'}</M>.
            </li>
            <li>
              Mảng cộng dồn (bài B9): hỏi <M>{'O(1)'}</M>, nhưng mỗi lần gán phải sửa <M>{'O(n)'}</M> giá trị tiền tố. Cũng <M>{'O(nq)'}</M>.
            </li>
          </ul>
          <p>
            Cần một cách cân bằng hai việc. Ý tưởng: tính sẵn tổng của một số đoạn "đẹp". Lấy cả dãy, chia đôi, mỗi nửa lại chia đôi, đến khi còn một phần tử. Các đoạn này xếp thành một cây nhị
            phân có khoảng <M>{'2n'}</M> nút, cao khoảng <M>{'\\log_2 n'}</M>.
          </p>
          <ul>
            <li>Hỏi tổng một đoạn bất kỳ: ghép nó từ vài đoạn đẹp không chồng nhau, chỉ cần khoảng 2 đoạn mỗi tầng.</li>
            <li>Gán một phần tử: chỉ các đoạn đẹp chứa phần tử đó thay đổi, mỗi tầng một đoạn.</li>
          </ul>
          <p>Cả hai thao tác chỉ còn <M>{'O(\\log n)'}</M>. Cấu trúc này gọi là cây phân đoạn (segment tree).</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Mỗi nút ghi tổng ở giữa và đoạn nó quản lý ở dưới. Khi hỏi tổng: nút viền chấm là nằm ngoài đoạn, nút viền gạch là giao một phần, nút đỏ có sao là phủ đủ và được lấy nguyên. Khi gán,
          theo dõi đường đi từ gốc xuống lá rồi các nút được tính lại trên đường về.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Dãy 2 −1 5 3 0 4, hỏi tổng [2, 5]. Bảng giữ bước phân loại mỗi nút và bước cộng kết quả, sinh từ chính mô phỏng.</p>
        <HandTrace def={sim} input={'6 1\n2 -1 5 3 0 4\n2 2 5'} anchors={['q-ngoai', 'q-phu-du', 'q-chia', 'q-gop']} cols={['node', 'l', 'r', 'trả về']} caption="Truy vấn tổng [2, 5]" />
        <Snapshot def={sim} input={'6 1\n2 -1 5 3 0 4\n2 2 5'} caption="Kết thúc truy vấn: ba nút [2,2], [3,3] và [4,5] phủ khít đoạn [2, 5], tổng −1 + 5 + 3 = 7." />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến.</b> Với mọi nút quản lý <M>{'[l, r]'}</M>: <M>{'t[\\text{node}] = a_l + \\dots + a_r'}</M>. Hàm xây đúng theo quy nạp từ lá lên. Khi gán <M>{'a_{pos}'}</M>, chỉ những nút
            có <M>{'l \\le pos \\le r'}</M> đổi tổng, và chúng nằm trên đúng một đường gốc–lá; hàm cập nhật tính lại từng nút trên đường đó từ dưới lên, nên bất biến được giữ.
          </p>
          <p>
            <b>Truy vấn đúng.</b> Chứng minh bằng quy nạp theo độ dài đoạn của nút: <code>query(node, l, r, u, v)</code> trả về tổng các phần tử thuộc <M>{'[l, r] \\cap [u, v]'}</M>.
          </p>
          <ul>
            <li>Ngoài đoạn: giao rỗng, tổng 0.</li>
            <li>
              Nằm trọn: giao chính là <M>{'[l, r]'}</M>, tổng là <M>{'t[\\text{node}]'}</M> theo bất biến.
            </li>
            <li>
              Giao một phần: <M>{'[l, r] \\cap [u, v]'}</M> tách thành phần thuộc <M>{'[l, mid]'}</M> và phần thuộc <M>{'[mid+1, r]'}</M>; hai lời gọi con trả về đúng hai phần này.
            </li>
          </ul>
          <p>
            <b>Số nút được thăm.</b> Một nút giao một phần với <M>{'[u, v]'}</M> phải chứa <M>{'u'}</M> hoặc <M>{'v'}</M> ở bên trong (nếu không, nó nằm ngoài hoặc nằm trọn). Các nút cùng tầng
            không chồng nhau, nên mỗi tầng có không quá 2 nút giao một phần, và chúng sinh ra không quá 4 nút được thăm ở tầng dưới.
          </p>
          <p>
            <b>Cỡ mảng 4n.</b> Cây cao <M>{'h = \\lceil \\log_2 n \\rceil'}</M>, chỉ số nút không vượt <M>{'2^{h+1} - 1 < 4n'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <MB>{'\\text{xây: } O(n), \\qquad \\text{gán: } O(\\log n), \\qquad \\text{hỏi: } O(\\log n) \\text{ (không quá } 4\\lceil\\log_2 n\\rceil \\text{ nút)}'}</MB>
          <p>
            Cả bài <M>{'O(n + q \\log n)'}</M>, bộ nhớ <M>{'4n'}</M> số long long, khoảng 6,4 MB với <M>{'n = 2 \\cdot 10^5'}</M>.
          </p>
          <ul>
            <li>
              C++: <M>{'n, q'}</M> tới khoảng <M>{'10^6'}</M> vẫn kịp 1 giây.
            </li>
            <li>
              Python: mỗi lời gọi hàm tốn nhiều thời gian. Với <M>{'n = q = 2 \\cdot 10^5'}</M>, bản đệ quy mất khoảng 1,5 đến 2 giây, bản không đệ quy (tab thứ ba ở mục Cài đặt) khoảng 1 giây, vẫn sát
              giới hạn. Bản đệ quy kịp khoảng <M>{'n, q \\le 10^5'}</M>.
            </li>
          </ul>
          <Timing />
        </div>
      </Sec>

      <Sec id="cai-dat">
        <CodePanel
          files={[
            { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
            { id: 'py', label: 'Python đệ quy', lang: 'python', src: py },
            { id: 'py-fast', label: 'Python không đệ quy', lang: 'python', src: pyFast },
          ]}
          lineNotes={lineNotes}
          maxHeight="36rem"
        />
        <Callout>
          <p>
            Bản không đệ quy đặt lá ở <code>t[size .. 2·size − 1]</code> và đi từ hai đầu mút lên dần. Nó cho cùng kết quả với bản đệ quy trên mọi bộ kiểm thử, nhưng khó mở rộng hơn khi học cập
            nhật lười (bài F16).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cấp phát mảng 2n"
          why={<p>Với n không phải lũy thừa của 2, chỉ số nút có thể vượt 2n. Ví dụ n = 6 dùng tới nút 13 &gt; 12.</p>}
          wrong={'t.assign(2 * n, 0);'}
          right={'t.assign(4 * n, 0);   // luôn đủ'}
        />
        <Mistake
          title="2. Tràn số"
          why={<p>Tổng của 2·10^5 số, mỗi số tới 10^9, có thể tới 2·10^14, vượt kiểu int.</p>}
          wrong={'vector<int> t;\nint query(int node, int l, int r, int u, int v);'}
          right={'vector<long long> t;\nlong long query(int node, int l, int r, int u, int v);'}
        />
        <Mistake
          title="3. Quên tính lại nút cha sau khi gán"
          why={<p>Lá đã đổi nhưng các nút phía trên vẫn giữ tổng cũ. Truy vấn lấy nguyên nút cha sẽ ra kết quả cũ.</p>}
          wrong={'if (pos <= mid) update(2 * node, l, mid, pos, val);\nelse update(2 * node + 1, mid + 1, r, pos, val);\n// thiếu dòng gộp'}
          right={'if (pos <= mid) update(2 * node, l, mid, pos, val);\nelse update(2 * node + 1, mid + 1, r, pos, val);\nt[node] = t[2 * node] + t[2 * node + 1];'}
        />
        <Mistake
          title="4. Viết sai điều kiện nằm ngoài"
          why={<p>Hai đoạn không giao nhau khi đoạn hỏi kết thúc trước l HOẶC bắt đầu sau r. Dùng "và" thì điều kiện không bao giờ đúng, hàm đi xuống tận lá và cộng cả phần tử ngoài đoạn.</p>}
          wrong={'if (v < l && r < u) return 0;'}
          right={'if (v < l || r < u) return 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <p>Nghĩ đến cây phân đoạn khi:</p>
          <ul>
            <li>Có nhiều truy vấn trên đoạn (tổng, min, max, ƯCLN, đếm) xen kẽ với cập nhật phần tử.</li>
            <li>Phép gộp có tính kết hợp: kết quả của đoạn ghép được từ kết quả hai nửa.</li>
            <li>n, q cỡ 10^5 đến 10^6, cần mỗi thao tác khoảng log n.</li>
          </ul>
          <p>Dùng công cụ khác khi:</p>
          <ul>
            <li>Không có cập nhật: mảng cộng dồn (bài B9) cho tổng, bảng thưa (bài F12) cho min, max.</li>
            <li>Chỉ cần tổng với cập nhật điểm: cây Fenwick (bài F13) ngắn hơn và nhanh hơn.</li>
            <li>Cập nhật cả một đoạn (cộng v vào a[l..r]): cần cập nhật lười (bài F16).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Nhỏ nhất trên đoạn',
              level: 'dễ',
              statement: <p>Giống bài mở đầu nhưng truy vấn loại 2 hỏi giá trị nhỏ nhất trên a[l..r].</p>,
              hints: [<>Đổi phép gộp. Nút nằm ngoài đoạn nên trả về giá trị nào để không ảnh hưởng tới min?</>],
              solution: <p>t[node] = min(hai con). Nút ngoài đoạn trả về một số rất lớn (ví dụ LLONG_MAX). Mọi phần khác giữ nguyên.</p>,
            },
            {
              title: 'Đếm số 0',
              level: 'dễ',
              statement: <p>Dãy n số có gán phần tử. Truy vấn: trên a[l..r] có bao nhiêu số bằng 0?</p>,
              hints: [<>Mỗi lá lưu 1 nếu phần tử bằng 0, ngược lại 0.</>],
              solution: <p>Cây tổng trên dãy b_i = (a_i == 0). Gán a_i = v thì gán b_i = (v == 0).</p>,
            },
            {
              title: 'Vị trí đầu tiên đủ lớn',
              level: 'trung bình',
              statement: <p>Dãy n số có gán phần tử. Truy vấn: tìm vị trí i nhỏ nhất có a_i ≥ x, hoặc in −1. Mỗi truy vấn O(log n).</p>,
              hints: [<>Lưu max ở mỗi nút. Nếu max của gốc &lt; x thì không có.</>, <>Từ gốc, nếu max con trái ≥ x thì đáp án nằm bên trái, ngược lại sang phải.</>],
              solution: <p>Cây max. Đi một đường từ gốc xuống: ưu tiên con trái khi max của nó ≥ x. Tới lá là đáp án. O(log n).</p>,
            },
            {
              title: 'Đếm nghịch thế',
              level: 'khó',
              statement: <p>Cho dãy n ≤ 2·10^5 số nguyên tới 10^9. Đếm số cặp i &lt; j có a_i &gt; a_j.</p>,
              hints: [
                <>Duyệt j từ trái sang. Cần biết có bao nhiêu phần tử đã gặp lớn hơn a_j.</>,
                <>Giá trị lớn nên nén tọa độ (bài B12) về 1..n, rồi dựng cây tổng trên trục giá trị: lá k đếm số lần giá trị k đã xuất hiện.</>,
              ],
              solution: (
                <p>
                  Nén giá trị. Với mỗi j: cộng vào đáp án tổng trên đoạn (c_j, n] của cây, rồi tăng lá c_j thêm 1. Đáp án dùng long long. O(n log n). Cách khác: sắp xếp trộn (bài B2).
                </p>
              ),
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
