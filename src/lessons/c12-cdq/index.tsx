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
        <Problem name="Đếm điểm bị trội" file={meta.problemFile}>
          <p>
            n sản phẩm ra mắt lần lượt, sản phẩm thứ i có giá <M>{'a_i'}</M> và cân nặng <M>{'b_i'}</M>. Với mỗi sản phẩm j, đếm số sản phẩm ra mắt <b>trước</b> nó mà vừa rẻ hơn hoặc bằng, vừa
            nhẹ hơn hoặc bằng: số i &lt; j có <M>{'a_i \\le a_j'}</M> và <M>{'b_i \\le b_j'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng đầu n, sau đó n dòng <M>{'a_i\\ b_i'}</M>. <b>Kết quả ra:</b> n số trên một dòng. <b>Ràng buộc:</b> <M>{'1 \\le n \\le 4 \\cdot 10^4'}</M>,{' '}
            <M>{'1 \\le a_i, b_i \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Có ba điều kiện: i &lt; j, a, b. Nếu chỉ có hai (i &lt; j và b), duyệt j tăng dần với cây Fenwick là xong (bài F13). Chia để trị <b>CDQ</b> (đặt theo tên người phổ biến kỹ thuật này)
            tiêu bớt một điều kiện bằng phép chia đôi:
          </p>
          <ul>
            <li>Chia đoạn chỉ số [l, r) làm hai nửa, đệ quy đếm các cặp nằm hẳn trong một nửa.</li>
            <li>
              Còn lại các cặp i ở nửa trái, j ở nửa phải: <b>điều kiện i &lt; j tự đúng</b>. Chỉ còn a và b, đúng là bài hai chiều: sắp hai nửa theo a, quét nửa phải theo a tăng, <b>nửa trái cập
              nhật</b> (đưa b vào Fenwick khi a đủ nhỏ), <b>nửa phải hỏi</b> (đếm b ≤ b[j]).
            </li>
          </ul>
          <p>
            Như sắp xếp trộn (bài B2), sau bước gộp ta trộn hai nửa theo a, nên ở tầng trên các nửa đã sắp sẵn. Mỗi cặp (i, j) được đếm đúng một lần: tại nút nhỏ nhất chứa cả i và j, nơi i rơi
            vào nửa trái và j vào nửa phải.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Hàng giữa là cây Fenwick vẽ dưới dạng số điểm ở mỗi giá trị b; khi một điểm hỏi, các ô b ≤ b[j] được tô. Cây chia đôi bên dưới cho biết đang gộp đoạn nào.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['cap-nhat', 'hoi']} cols={['đoạn', 'đã đưa vào', 'kết quả hỏi']} caption="Ví dụ 1: các lần cập nhật và hỏi" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Cặp (i, j) với i &lt; j: đi từ gốc xuống, hai chỉ số cùng nửa thì cùng đi xuống nút con. Có đúng một nút nơi chúng tách ra: i sang trái, j sang phải. Chỉ tại nút đó cặp được xét, nên
            không đếm trùng, không sót.
          </p>
          <p>
            Tại nút đó, khi j hỏi, cây chứa đúng các điểm nửa trái có a ≤ a[j]: nửa trái sắp theo a nên vòng while đưa vào đúng một tiền tố của nó, và vì nửa phải cũng sắp theo a, tiền tố này
            chỉ lớn dần. Fenwick đếm trong số đó các điểm có b ≤ b[j].
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Cây chia có log n tầng. Ở mỗi tầng, mỗi điểm được đưa vào, rút ra hoặc hỏi Fenwick một lần, mỗi lần O(log n), cộng trộn O(n): tổng <M>{'O(n \\log^2 n)'}</M>. Bộ nhớ O(n).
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
            b được nén về 1..n trước để làm chỉ số Fenwick. Bản Python dùng sorted(..., key) thay cho trộn tay: sắp xếp của Python ổn định và nhận ra hai đoạn đã sắp, nên chạy gần như trộn O(n).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng < khi so a"
          why={<p>Điểm nửa trái có a bằng a[j] không được đưa vào trước khi j hỏi: thiếu cặp. Ví dụ 2 (ba điểm trùng nhau) sẽ in 0 0 0 0.</p>}
          wrong={'while (i < m && a[ord[i]] < a[ord[j]]) ...'}
          right={'while (i < m && a[ord[i]] <= a[ord[j]]) ...'}
        />
        <Mistake
          title="2. Dùng thẳng b làm chỉ số Fenwick"
          why={<p>b tới 10^9: mảng Fenwick cỡ 10^9 không vừa bộ nhớ. Chỉ thứ tự của b là quan trọng, nên nén về 1..n.</p>}
          wrong={'vector<int> bit(1000000001);\nadd(b[i], 1);'}
          right={'b[i] = lower_bound(vals.begin(), vals.end(), b[i]) - vals.begin() + 1;\nadd(b[i], 1);  // bit cỡ n + 1'}
        />
        <Mistake
          title="3. Không rút các điểm khỏi Fenwick"
          why={<p>Điểm của nút trước còn trong cây làm các nút sau đếm thừa.</p>}
          wrong={'// bỏ qua bước rút'}
          right={'for (int k = l; k < i; k++) add(b[ord[k]], -1);'}
        />
        <Mistake
          title="4. Gộp trước khi đệ quy"
          why={<p>Bước gộp cần hai nửa đã được sắp theo a, mà việc sắp chỉ xong sau khi đệ quy hai nửa (rồi trộn).</p>}
          wrong={'gop(l, m, r);\ncdq(l, m); cdq(m, r);'}
          right={'cdq(l, m); cdq(m, r);\ngop(l, m, r);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đếm cặp thỏa ba điều kiện thứ tự (thứ tự bộ ba, "partial order" ba chiều).</li>
            <li>Bài có cập nhật và truy vấn xen kẽ, làm offline được: thời điểm là một chiều, chia đôi theo thời gian để cập nhật trước ảnh hưởng truy vấn sau.</li>
            <li>Tối ưu quy hoạch động dp[j] = max(dp[i]) với i &lt; j thỏa hai điều kiện khác: CDQ theo thứ tự in-order (giải nửa trái, gộp, rồi mới giải nửa phải).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Ba chiều đầy đủ',
              level: 'trung bình',
              statement: <p>n điểm (a, b, c), không có thứ tự thời gian. Với mỗi điểm đếm số điểm khác có a, b, c đều ≤.</p>,
              hints: [<>Sắp theo (a, b, c) để a làm chiều "thời gian"; điểm trùng hoàn toàn phải gộp lại và đếm riêng.</>],
              solution: <p>Gộp các điểm trùng thành một điểm có trọng số; CDQ theo thứ tự đã sắp, chiều b trong bước gộp, c trên Fenwick. Mỗi nhóm trùng cộng thêm (số điểm trong nhóm − 1).</p>,
            },
            {
              title: 'Số nghịch thế động',
              level: 'khó',
              statement: <p>Hoán vị n phần tử, lần lượt xóa m phần tử. In số nghịch thế trước mỗi lần xóa.</p>,
              hints: [<>Đảo ngược: thêm dần phần tử. Mỗi phần tử có (thời điểm thêm, vị trí, giá trị).</>],
              solution: <p>Số nghịch thế mới khi thêm x = số phần tử thêm trước, vị trí trước x, giá trị lớn hơn + số phần tử vị trí sau, giá trị nhỏ hơn. Hai lần CDQ, mỗi lần O(n log² n).</p>,
            },
            {
              title: 'Dãy con tăng hai chiều dài nhất',
              level: 'khó',
              statement: <p>Chọn dãy con dài nhất i1 &lt; i2 &lt; … sao cho a và b đều tăng ngặt.</p>,
              hints: [<>dp[j] = 1 + max dp[i] với i &lt; j, a[i] &lt; a[j], b[i] &lt; b[j]. Fenwick lưu max thay vì tổng.</>],
              solution: <p>CDQ in-order: cdq(l, m), rồi dùng dp của nửa trái cập nhật nửa phải, rồi mới cdq(m, r). Chú ý so sánh chặt và thứ tự khi a bằng nhau.</p>,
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
