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
        <Problem name="Rải phân bón" file={meta.problemFile}>
          <p>
            Một cánh đồng chia thành lưới <M>{'n \\times m'}</M> ô, ban đầu mỗi ô có lượng phân bằng 0. Có <M>{'k'}</M> lượt rải: lượt thứ t cộng <M>{'v'}</M> vào mọi ô của hình chữ nhật có
            góc trên trái <M>{'(r_1, c_1)'}</M>, góc dưới phải <M>{'(r_2, c_2)'}</M> (<M>{'v'}</M> âm nghĩa là thu bớt). In lượng phân của mọi ô sau <M>{'k'}</M> lượt.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n, m, k'}</M>; <M>{'k'}</M> dòng tiếp, mỗi dòng <M>{'r_1\\ c_1\\ r_2\\ c_2\\ v'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'n'}</M> dòng, mỗi dòng <M>{'m'}</M> số.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n, m \\le 500'}</M>; <M>{'k \\le 10^5'}</M>; <M>{'|v| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cộng thẳng từng ô tốn tới <M>{'nm'}</M> phép mỗi lượt, tổng <M>{'k \\cdot nm = 2{,}5 \\cdot 10^{10}'}</M>. Nhưng đề chỉ hỏi lưới <b>cuối cùng</b>, nên ta có thể ghi tạm "lời
            nhắn" rồi tính một lần ở cuối.
          </p>
          <p>
            <b>Một chiều.</b> Cộng <M>{'v'}</M> vào đoạn <M>{'[l, r]'}</M>: ghi <M>{'D_l \\mathrel{+}= v'}</M> và <M>{'D_{r+1} \\mathrel{-}= v'}</M>. Cuối cùng{' '}
            <M>{'a_i = D_1 + \\dots + D_i'}</M>: ô trong đoạn gặp dấu +v, ô sau đoạn gặp cả +v lẫn −v. Mảng hiệu là phép ngược của mảng cộng dồn (bài B9).
          </p>
          <p>
            <b>Hai chiều.</b> Giá trị ô <M>{'(i, j)'}</M> là tổng mọi dấu nằm phía trên bên trái nó. Để chỉ hình chữ nhật nhận <M>{'v'}</M>, ghi bốn dấu:
          </p>
          <MB>{'D_{r_1,c_1} \\mathrel{+}= v,\\quad D_{r_1,c_2+1} \\mathrel{-}= v,\\quad D_{r_2+1,c_1} \\mathrel{-}= v,\\quad D_{r_2+1,c_2+1} \\mathrel{+}= v'}</MB>
          <p>Cuối cùng cộng dồn hai chiều trên D, đúng công thức của bài B9.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Pha ghi dấu: bên trái là D với bốn ô vừa ghi (viền dày là dấu cộng, chấm mờ là dấu trừ), bên phải là vùng thật được cộng. Pha cộng dồn: từng ô của D gom dấu từ ô trên, ô trái, trừ ô
          chéo, và lưới thật hiện dần.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Ví dụ 2 (một hàng, đúng là mảng hiệu một chiều). Pha ghi dấu:</p>
        <HandTrace def={sim} input={'1 6 3\n1 2 1 4 3\n1 3 1 6 1\n1 1 1 1 7'} anchors={['danh-dau']} cols={['cập nhật', 'hình', 'v']} caption="Mỗi lượt ghi dấu ở đầu đoạn và ngay sau cuối đoạn" />
        <p className="prose-ctq">Sau ba lượt, hàng 1 của D (cột 1..7) là 7, −4, 1, 0, −3, 0, −1. Pha cộng dồn:</p>
        <HandTrace def={sim} input={'1 6 3\n1 2 1 4 3\n1 3 1 6 1\n1 1 1 1 7'} anchors={['cong-don']} cols={['j', 'dấu ở ô', 'giá trị thật']} caption="Giá trị thật = tổng các dấu từ đầu tới ô đó" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Sau pha cộng dồn, ô <M>{'(i, j)'}</M> bằng tổng mọi dấu ở <M>{'(x, y)'}</M> với <M>{'x \\le i,\\ y \\le j'}</M>. Xét riêng một lượt rải và đếm xem ô <M>{'(i, j)'}</M> "thấy" dấu nào của
            nó:
          </p>
          <ul>
            <li>Trong hình chữ nhật: chỉ thấy +v ở góc trên trái. Tổng v.</li>
            <li>Bên phải hình (cùng hàng, j &gt; c2): thấy +v và −v ở (r1, c2+1). Tổng 0. Bên dưới tương tự.</li>
            <li>Góc dưới phải (i &gt; r2, j &gt; c2): thấy cả bốn dấu, +v − v − v + v = 0.</li>
            <li>Phía trên hoặc bên trái hình: không thấy dấu nào. Tổng 0.</li>
          </ul>
          <p>Các lượt rải cộng chồng lên nhau một cách độc lập, nên kết quả đúng với mọi k.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi lượt <M>{'O(1)'}</M> (4 phép ghi), cộng dồn <M>{'O(nm)'}</M>: tổng <M>{'O(k + nm)'}</M> ≈ <M>{'3{,}5 \\cdot 10^5'}</M>. Bộ nhớ <M>{'O(nm)'}</M>.
          </p>
          <ul>
            <li>C++: giá trị tới 10^5 · 10^9 = 10^14, dùng long long.</li>
            <li>Python: in 250 000 số nên gom cả hàng bằng join rồi ghi một lần.</li>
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
          maxHeight="30rem"
        />
        <Callout>
          <p>
            Cộng dồn ngay trên D giúp tiết kiệm một mảng. Nếu sau đó còn hỏi tổng hình chữ nhật, cộng dồn thêm một lần nữa để được bảng P của bài B9.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Mảng D thiếu hàng n + 1, cột m + 1"
          why={<p>Hình chạm mép dưới hoặc mép phải ghi dấu vào D[n+1][…] hay D[…][m+1]: ra ngoài mảng nếu chỉ cấp phát n + 1.</p>}
          wrong={'vector<vector<long long>> D(n + 1, vector<long long>(m + 1, 0));'}
          right={'vector<vector<long long>> D(n + 2, vector<long long>(m + 2, 0));'}
        />
        <Mistake
          title="2. Ghi dấu trừ tại r thay vì r + 1"
          why={<p>Ô cuối đoạn mất v vì gặp dấu trừ ngay tại nó.</p>}
          wrong={'D[l] += v; D[r] -= v;'}
          right={'D[l] += v; D[r + 1] -= v;'}
        />
        <Mistake
          title="3. Quên dấu bù ở góc chéo"
          why={<p>Vùng phía dưới bên phải hình bị trừ v hai lần, ra −v.</p>}
          wrong={'D[r1][c1] += v; D[r1][c2 + 1] -= v; D[r2 + 1][c1] -= v;'}
          right={'D[r1][c1] += v; D[r1][c2 + 1] -= v; D[r2 + 1][c1] -= v; D[r2 + 1][c2 + 1] += v;'}
        />
        <Mistake
          title="4. Cộng dồn chỉ theo hàng"
          why={<p>Cộng dồn theo hàng xong phải cộng dồn tiếp theo cột (hoặc dùng công thức bốn ô). Chỉ một chiều thì dấu ở hàng r1 không lan xuống các hàng dưới.</p>}
          wrong={'for (...) D[i][j] += D[i][j - 1];'}
          right={'for (...) D[i][j] += D[i - 1][j] + D[i][j - 1] - D[i - 1][j - 1];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Nhiều thao tác "cộng v vào đoạn / hình chữ nhật", chỉ hỏi kết quả sau cùng.</li>
            <li>Đếm số đoạn phủ mỗi điểm (lịch hẹn, ca trực, đèn chiếu): mỗi đoạn là +1 ở đầu, −1 sau cuối.</li>
            <li>Tọa độ lớn tới 10^9 nhưng ít đoạn: kết hợp với nén tọa độ (bài B12).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Giờ đông khách nhất',
              level: 'dễ',
              statement: <p>n ≤ 10^5 khách, khách i ở trong quán từ phút l tới phút r (0 ≤ l ≤ r ≤ 10^6). Tìm số khách lớn nhất cùng có mặt.</p>,
              hints: [<>Mỗi khách: +1 tại l, −1 tại r + 1.</>],
              solution: <p>Mảng hiệu dài 10^6 + 2, cộng dồn và lấy max. O(n + T).</p>,
            },
            {
              title: 'Tô màu nhiều lớp',
              level: 'trung bình',
              statement: <p>Lưới 1000 × 1000, 10^5 tấm kính hình chữ nhật đặt chồng lên. Đếm số ô bị phủ bởi đúng k tấm.</p>,
              hints: [<>Mỗi tấm là một lượt cộng 1 vào hình chữ nhật.</>],
              solution: <p>Mảng hiệu hai chiều, cộng dồn, đếm ô bằng k. O(nm + số tấm).</p>,
            },
            {
              title: 'Cộng cấp số cộng vào đoạn',
              level: 'khó',
              statement: <p>Dãy n ≤ 10^5 số 0. Mỗi thao tác (l, r) cộng 1, 2, 3, …, r − l + 1 vào a_l, …, a_r. In dãy cuối.</p>,
              hints: [<>Lấy hiệu hai lần: hiệu của cấp số cộng là hằng số.</>, <>Dùng hai tầng mảng hiệu: tầng trên đánh dấu số 1 cho mọi ô trong đoạn, tầng dưới sửa phần dư ở r + 1.</>],
              solution: <p>Ghi E[l] += 1, E[r+1] −= 1, F[r+1] −= (r − l + 1). Cộng dồn E rồi cộng F vào, cộng dồn thêm một lần nữa. O(n + q).</p>,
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
