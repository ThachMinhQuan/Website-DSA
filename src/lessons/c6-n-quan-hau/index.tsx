import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';


function NodeTable() {
  const rows = [
    [4, 16, 2, '256', '24'],
    [5, 53, 10, '3 125', '120'],
    [6, 152, 4, '46 656', '720'],
    [7, 551, 40, '823 543', '5 040'],
    [8, 2056, 92, '16 777 216', '40 320'],
    [9, 8393, 352, '387 420 489', '362 880'],
    [10, 35538, 724, '10^{10}', '3 628 800'],
  ];
  return (
    <div className="overflow-x-auto my-3 border border-line rounded-lg bg-paper">
      <table className="w-full text-sm">
        <caption className="text-left px-3 py-2 text-muted">Bàn trống: số lần đặt hậu của quay lui so với số dãy phải sinh nếu vét cạn (đếm bằng chương trình)</caption>
        <thead>
          <tr className="border-y border-line bg-code">
            <th className="px-3 py-1.5 text-left">n</th>
            <th className="px-3 py-1.5 text-left">Số lần đặt hậu (quay lui)</th>
            <th className="px-3 py-1.5 text-left">Số cách</th>
            <th className="px-3 py-1.5 text-left">
              <M>{'n^n'}</M> (mỗi hàng một hậu)
            </th>
            <th className="px-3 py-1.5 text-left">
              <M>{'n!'}</M> (thêm khác cột)
            </th>
          </tr>
        </thead>
        <tbody className="font-mono">
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-line">
              <td className="px-3 py-1">{r[0]}</td>
              <td className="px-3 py-1">{r[1]}</td>
              <td className="px-3 py-1">{r[2]}</td>
              <td className="px-3 py-1">{String(r[3]).includes('^') ? <M>{String(r[3])}</M> : r[3]}</td>
              <td className="px-3 py-1">{r[4]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Đặt hậu trên bàn cờ có ô cấm" file={meta.problemFile}>
          <p>
            Bàn cờ <M>{'n \\times n'}</M> có một số ô cấm. Hãy đặt <M>{'n'}</M> quân hậu sao cho không hai quân nào cùng hàng, cùng cột hay cùng đường chéo, và không quân nào đứng trên ô cấm.
          </p>
          <p>
            Đếm số cách đặt. Nếu có ít nhất một cách, in thêm cách nhỏ nhất theo thứ tự từ điển của dãy <M>{'c_1, c_2, \\dots, c_n'}</M>, trong đó <M>{'c_i'}</M> là cột của quân hậu ở
            hàng <M>{'i'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n'}</M>; <M>{'n'}</M> dòng tiếp theo, mỗi dòng <M>{'n'}</M> ký tự: dấu chấm là ô trống, dấu # là ô cấm.
          </p>
          <p>
            <b>Kết quả ra:</b> dòng 1 là số cách; nếu số cách lớn hơn 0, dòng 2 là <M>{'c_1, \\dots, c_n'}</M> (cột đánh số từ 1).
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 12'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p>
            Ví dụ 2: bàn 4 × 4 trống có hai cách là (2, 4, 1, 3) và (3, 1, 4, 2). Ô hàng 1, cột 2 bị cấm nên cách thứ nhất không dùng được.
          </p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cách ngây thơ nhất là chọn <M>{'n'}</M> ô bất kỳ trong <M>{'n^2'}</M> ô rồi kiểm tra. Với <M>{'n = 8'}</M> đã có <M>{'\\binom{64}{8} \\approx 4{,}4 \\cdot 10^9'}</M> cách chọn.
          </p>
          <p>
            Nhận xét thứ nhất: mỗi hàng có đúng một hậu. Cấu hình chỉ còn là một dãy <M>{'(c_0, \\dots, c_{n-1})'}</M>, tức <M>{'n^n'}</M> dãy. Nhận xét thứ hai: các <M>{'c_i'}</M> phải khác
            nhau, còn <M>{'n!'}</M> hoán vị. Vẫn là sinh xong rồi mới kiểm tra.
          </p>
          <p>
            Nhận xét quyết định: nếu hai hậu đầu tiên đã ăn nhau thì mọi cách đặt tiếp đều hỏng. Vậy hãy đặt từng hàng và kiểm tra <b>ngay khi đặt</b>. Gặp xung đột thì bỏ cả nhánh, quay lại
            hàng trước thử cột khác. Đó là thuật toán quay lui (backtracking).
          </p>
          <p>
            Để kiểm tra một ô trong <M>{'O(1)'}</M>, dùng ba mảng đánh dấu: cột <M>{'c'}</M>, đường chéo chính có <M>{'r - c'}</M> không đổi, đường chéo phụ có <M>{'r + c'}</M> không đổi.
          </p>
          <NodeTable />
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Bàn cờ và cây quay lui chạy cùng nhau. Nút viền đậm là đường đi hiện tại, nút đỏ có sao là lá cho một cách đặt, nút mờ là nhánh không dẫn tới cách nào. Khi một ô bị khống chế, quân
          hậu gây ra xung đột được viền gạch. Bật "Đoán trước" để tự quyết định ô có đặt được không trước khi xem.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Bàn 4 × 4 trống. Bảng chỉ giữ các bước đặt hậu, quay lui và tìm được cách; được sinh từ chính mô phỏng.</p>
        <HandTrace def={sim} input={'4'} anchors={['dat', 'go-bo', 'dem']} cols={['r', 'c', 'pos', 'cnt']} caption="Quay lui trên bàn 4 × 4" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến.</b> Khi vào <code>tryRow(r)</code>, các hàng <M>{'0..r-1'}</M> đã có hậu đôi một không ăn nhau, không nằm trên ô cấm, và ba mảng đánh dấu ghi đúng các cột, đường
            chéo của chúng. Lệnh đặt hậu giữ bất biến cho lời gọi con; ba lệnh gỡ bỏ khôi phục nó cho lần thử cột kế tiếp.
          </p>
          <p>
            <b>Kiểm tra đường chéo đúng.</b> Hai ô cùng đường chéo khi và chỉ khi <M>{'|r_1 - r_2| = |c_1 - c_2|'}</M>, tương đương
          </p>
          <MB>{'r_1 - c_1 = r_2 - c_2 \\quad\\text{hoặc}\\quad r_1 + c_1 = r_2 + c_2.'}</MB>
          <p>
            <b>Không bỏ sót.</b> Mỗi cách hợp lệ ứng với một dãy <M>{'(c_0, \\dots, c_{n-1})'}</M>. Mọi tiền tố của dãy đó cũng hợp lệ, nên không có tiền tố nào bị cắt. Thuật toán đi đúng
            theo dãy đó tới lá và đếm nó.
          </p>
          <p>
            <b>Không đếm sai, không đếm trùng.</b> Lá chỉ đạt tới khi mọi hậu đã qua kiểm tra với các hậu trước, nên cách được đếm đều hợp lệ. Hai đường đi khác nhau cho hai dãy khác nhau.
          </p>
          <p>
            <b>Cách đầu tiên nhỏ nhất theo từ điển.</b> Ở mọi hàng, các cột được thử theo thứ tự tăng dần, nên các dãy được gặp theo đúng thứ tự từ điển.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Hàng 0 có tối đa <M>{'n'}</M> lựa chọn, hàng 1 tối đa <M>{'n - 1'}</M> (khác cột),... nên số nút không quá <M>{'n + n(n-1) + \\dots + n! = O(n!)'}</M>. Mỗi nút duyệt{' '}
            <M>{'n'}</M> cột với kiểm tra <M>{'O(1)'}</M>, nên chặn trên là <M>{'O(n \\cdot n!)'}</M>. Thực tế nhỏ hơn rất nhiều: bảng ở mục 3 cho thấy với <M>{'n = 10'}</M> chỉ có khoảng
            35 nghìn lần đặt hậu. Bộ nhớ <M>{'O(n)'}</M>: các mảng đánh dấu và ngăn xếp đệ quy sâu <M>{'n + 1'}</M>.
          </p>
          <p>Cỡ dữ liệu chạy kịp trong 1 giây với bàn trống:</p>
          <ul>
            <li>C++: tới <M>{'n = 12'}</M> thoải mái (khoảng 860 nghìn lần đặt hậu), <M>{'n = 14'}</M> vẫn kịp nếu viết bằng mặt nạ bit (bài luyện tập 4).</li>
            <li>
              Python: bàn trống <M>{'n = 12'}</M> chạy khoảng dưới 1 giây trên máy đo (số đo dưới đây), không còn dư nhiều. Với <M>{'n = 13'}</M> số lần đặt hậu tăng khoảng 5 lần nên quá giờ.
            </li>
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
          maxHeight="34rem"
        />
        <Callout>
          <p>
            Bản Python đặt <code>try_row</code> bên trong <code>solve</code> để dùng chung các mảng mà không cần biến toàn cục. Biến đếm phải khai báo <code>nonlocal</code> vì hàm con gán lại
            nó. Đệ quy chỉ sâu <M>{'n + 1 \\le 13'}</M> tầng nên không cần nâng giới hạn đệ quy.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên gỡ dấu khi quay lui"
          why={<p>Sau khi nhánh con kết thúc, cột và hai đường chéo vẫn bị đánh dấu. Các cột sau bị chặn oan nên số cách đếm được nhỏ hơn thật.</p>}
          wrong={'usedCol[c] = usedD1[r - c + n - 1] = usedD2[r + c] = true;\ntryRow(r + 1);\n// thiếu bước gỡ'}
          right={'usedCol[c] = usedD1[r - c + n - 1] = usedD2[r + c] = true;\ntryRow(r + 1);\nusedCol[c] = usedD1[r - c + n - 1] = usedD2[r + c] = false;'}
        />
        <Mistake
          title="2. Chỉ số đường chéo bị âm"
          why={<p>r − c có thể âm, ví dụ ô (0, 3) cho −3. Truy cập mảng với chỉ số âm là lỗi ngoài mảng.</p>}
          wrong={'if (usedD1[r - c]) continue;'}
          right={'if (usedD1[r - c + n - 1]) continue;   // dời về đoạn 0..2n-2'}
        />
        <Mistake
          title="3. Mảng đường chéo cỡ n"
          why={<p>Có 2n − 1 đường chéo mỗi chiều. Cấp phát n phần tử thì r + c = 2n − 2 vượt khỏi mảng.</p>}
          wrong={'usedD1.assign(n, false);\nusedD2.assign(n, false);'}
          right={'usedD1.assign(2 * n - 1, false);\nusedD2.assign(2 * n - 1, false);'}
        />
        <Mistake
          lang="python"
          title="4. Python: gán biến đếm trong hàm con mà không khai báo nonlocal"
          why={<p>Gán cnt += 1 trong hàm lồng làm Python coi cnt là biến cục bộ mới, và báo lỗi UnboundLocalError.</p>}
          wrong={'def solve(n):\n    cnt = 0\n    def try_row(r):\n        if r == n:\n            cnt += 1'}
          right={'def solve(n):\n    cnt = 0\n    def try_row(r):\n        nonlocal cnt\n        if r == n:\n            cnt += 1'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <p>Nghĩ đến quay lui khi:</p>
          <ul>
            <li>Đề yêu cầu liệt kê, đếm hoặc tìm một cấu hình thỏa nhiều ràng buộc, và dữ liệu nhỏ (thường n ≤ 10 đến 20).</li>
            <li>Cấu hình xây được từng phần, và một phần đã vi phạm thì chắc chắn không sửa được: kiểm tra sớm để cắt nhánh.</li>
          </ul>
          <p>Không nên dùng, hoặc cần thêm kỹ thuật, khi:</p>
          <ul>
            <li>Chỉ cần đếm và các nhánh có trạng thái trùng nhau: chuyển sang quy hoạch động, thường là quy hoạch động bitmask (bài E12).</li>
            <li>Cần tối ưu và có thể ước lượng cận cho nhánh: thêm nhánh cận (bài C9).</li>
            <li>n lớn và chỉ cần một cách đặt bất kỳ: có cách dựng trực tiếp theo công thức, hoặc tìm kiếm cục bộ (bài C13).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Quân xe trên bàn có ô cấm',
              level: 'dễ',
              statement: <p>Bàn n × n có ô cấm (n ≤ 10). Đếm số cách đặt n quân xe không ăn nhau, tức không hai quân cùng hàng hay cùng cột.</p>,
              hints: [<>Giữ nguyên khung tryRow, chỉ bỏ hai mảng đường chéo.</>],
              solution: <p>Quay lui theo hàng, chỉ dùng mảng usedCol. Số nút không quá n!, đủ nhanh với n ≤ 10.</p>,
            },
            {
              title: 'Đặt k quân hậu',
              level: 'trung bình',
              statement: <p>Bàn n × n trống (n ≤ 8) và số k ≤ n. Đếm số cách đặt k quân hậu không ăn nhau.</p>,
              hints: [<>Bây giờ có hàng không có hậu. Mỗi hàng có thêm một lựa chọn: bỏ trống.</>, <>Điều kiện dừng: đã xét hết n hàng; đếm khi số hậu đúng bằng k.</>],
              solution: (
                <p>
                  tryRow(r, placed): nếu r = n thì đếm khi placed = k. Ngược lại thử bỏ trống hàng r (nếu số hàng còn lại vẫn đủ cho k − placed hậu), rồi thử từng cột như cũ. Phần kiểm tra
                  "còn đủ hàng" là một phép cắt nhánh.
                </p>
              ),
            },
            {
              title: 'Hậu ăn điểm',
              level: 'trung bình',
              statement: <p>Mỗi ô của bàn 8 × 8 có một điểm từ 0 đến 99. Tìm cách đặt 8 quân hậu không ăn nhau có tổng điểm lớn nhất.</p>,
              hints: [<>Giữ tổng điểm như một tham số của lời gọi đệ quy.</>],
              solution: <p>Duyệt như bài gốc, truyền thêm tổng điểm hiện tại; ở lá thì cập nhật kết quả lớn nhất. Chỉ có 92 lá nên rất nhanh.</p>,
            },
            {
              title: 'N quân hậu bằng mặt nạ bit',
              level: 'khó',
              statement: <p>Đếm số cách đặt n quân hậu trên bàn trống với n ≤ 14 trong 1 giây (C++).</p>,
              hints: [
                <>Thay ba mảng bool bằng ba số nguyên: cols, diag1, diag2. Bit thứ c bật nghĩa là cột c ở hàng hiện tại bị chiếm.</>,
                <>Khi xuống một hàng, các ô bị đường chéo khống chế dịch sang trái hoặc sang phải một cột.</>,
                <>Các ô còn trống là ~(cols | diag1 | diag2) &amp; ((1 &lt;&lt; n) − 1). Lấy từng bit thấp nhất bằng x &amp; −x.</>,
              ],
              solution: (
                <p>
                  go(cols, d1, d2): nếu cols đủ n bit thì đếm 1. Ngược lại free = ~(cols | d1 | d2) &amp; full; lặp khi free ≠ 0: b = free &amp; −free; free −= b; go(cols | b, (d1 | b) &lt;&lt;
                  1, (d2 | b) &gt;&gt; 1). Mỗi nút chỉ duyệt các cột thật sự trống, không duyệt cả n cột. Xem thêm thao tác bit ở bài A12.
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
