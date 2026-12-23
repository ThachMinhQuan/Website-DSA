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
        <Problem name="Xếp hàng" file={meta.problemFile}>
          <p>n người đánh số 1..n đứng thành hàng theo thứ tự 1, 2, ..., n. Có q thao tác, mỗi thao tác là một trong hai loại:</p>
          <ul>
            <li>
              <code>1 x y</code>: người y rời chỗ và chen vào đứng ngay sau người x.
            </li>
            <li>
              <code>2 x</code>: người x rời hàng hẳn.
            </li>
          </ul>
          <p>Mọi thao tác đều hợp lệ (x, y đang trong hàng, x ≠ y). In số người còn lại, rồi in hàng từ đầu tới cuối (bỏ dòng này nếu hàng rỗng).</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>, 0 ≤ q ≤ 2·10<sup>5</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Giữ hàng trong mảng thì mỗi lần có người rời chỗ hay chen vào, mọi người phía sau phải dời một ô: O(n) mỗi thao tác, tổng 4·10<sup>10</sup>. Trong hàng người thật, chẳng ai phải dời: chỉ
            người đứng trước và sau chỗ đó <b>đổi người mình nhìn thấy</b>.
          </p>
          <p>
            <b>Danh sách liên kết đôi</b> ghi đúng điều đó: nxt[v] là người ngay sau v, prv[v] là người ngay trước v. Gỡ hay chèn chỉ đổi vài con trỏ, O(1). Thêm một nút <b>lính canh</b> 0 nối đầu với
            cuối thành vòng, nên không phải xét riêng đầu hàng hay cuối hàng.
          </p>
          <p>
            <b>Mảng động</b> (vector) thì ngược lại: truy cập thứ k O(1), thêm vào cuối O(1) trung bình nhờ nhân đôi dung lượng khi đầy, nhưng chèn, xoá ở giữa O(n).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Chọn "Mảng thường" để đếm số lần phải dời phần tử nếu giữ hàng trong mảng.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'5 3\n1 2 5\n2 3\n1 5 1'} anchors={['go', 'chen']} cols={['thao tác', 'còn trong hàng']} caption="Ví dụ 1: mỗi thao tác 1 gồm một bước gỡ và một bước chèn" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> đi từ 0 theo nxt lần lượt gặp đúng những người đang trong hàng theo thứ tự rồi quay về 0, và prv là chiều ngược lại.
          </p>
          <p>
            Gỡ v (có p = prv[v], s = nxt[v]): sau khi đặt nxt[p] = s, prv[s] = p, chuỗi đi từ 0 bỏ qua đúng v. Chèn y sau x (có s = nxt[x]): đặt y trỏ tới x và s, rồi x và s trỏ tới y, chuỗi đi qua x, y,
            s. Bất biến được giữ sau mỗi thao tác.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi thao tác O(1), in kết quả O(n): tổng O(n + q). Bộ nhớ O(n) cho hai mảng con trỏ.</p>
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
          maxHeight="32rem"
        />
        <Callout>
          <p>
            Cài bằng mảng chỉ số (nxt, prv) thay vì <code>new Node</code> và con trỏ thật: nhanh hơn, không rò bộ nhớ, và tra "người v ở đâu" là O(1) vì nút chính là chỉ số v. std::list cũng là danh sách
            liên kết đôi, nhưng muốn tìm nút của v vẫn phải lưu thêm iterator.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Sai thứ tự gán khi chèn"
          why={<p>Sửa nxt[x] trước thì mất dấu người đứng sau x.</p>}
          wrong={'nxt[x] = y;\nnxt[y] = nxt[x];  // nxt[x] đã là y!\nprv[y] = x;\nprv[nxt[y]] = y;'}
          right={'nxt[y] = nxt[x];\nprv[y] = x;\nprv[nxt[x]] = y;\nnxt[x] = y;'}
        />
        <Mistake
          title="2. Chèn trước khi gỡ"
          why={<p>Thao tác 1 x y: y vẫn đang nối với hai người cũ. Phải gỡ y trước, nếu không hàng bị rối thành vòng.</p>}
          wrong={'linkAfter(x, y);'}
          right={'unlink(y);\nlinkAfter(x, y);'}
        />
        <Mistake
          title="3. Đếm số người bằng cách duyệt mỗi lần"
          why={<p>Duyệt cả hàng sau mỗi thao tác là O(n) mỗi lần, mất hết lợi thế.</p>}
          wrong={'int cnt = 0;\nfor (int v = nxt[0]; v != 0; v = nxt[v]) cnt++;'}
          right={'// giữ cnt, giảm 1 mỗi khi có người rời hàng'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Nhiều thao tác chèn, xoá, di chuyển ở giữa dãy, và luôn biết phần tử cần thao tác (theo tên/số hiệu), không cần "phần tử thứ k".</li>
            <li>Xoá phần tử khỏi dãy rồi hỏi "người kế tiếp còn lại": nxt nhảy qua phần tử đã xoá.</li>
            <li>Cần truy cập theo vị trí: dùng mảng/vector; cần cả hai: cây cân bằng hoặc chia căn (học sau).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm chép của vector',
              level: 'dễ',
              statement: <p>Mô phỏng vector bắt đầu dung lượng 1, nhân đôi khi đầy. Đếm số lần chép phần tử khi push_back n lần.</p>,
              hints: [<>Mỗi lần đầy ở cỡ c thì chép c phần tử.</>],
              solution: <p>Tổng 1 + 2 + 4 + ... &lt; n: trung bình O(1) mỗi push_back.</p>,
            },
            {
              title: 'Vòng tròn loại người',
              level: 'trung bình',
              statement: <p>n người ngồi vòng tròn, đếm từ người 1, cứ người thứ k bị loại. In thứ tự bị loại (n, k ≤ 5000).</p>,
              hints: [<>Danh sách liên kết vòng, đi k − 1 bước rồi gỡ.</>],
              solution: <p>O(n·k). Với n lớn cần cây Fenwick để tìm người thứ k còn lại.</p>,
            },
            {
              title: 'Soạn thảo có con trỏ',
              level: 'trung bình',
              statement: <p>Xâu ban đầu rỗng, con trỏ soạn thảo; lệnh: gõ ký tự, sang trái, sang phải, xoá ký tự bên trái con trỏ.</p>,
              hints: [<>Mỗi ký tự là một nút; con trỏ là nút đứng ngay bên trái nó.</>],
              solution: <p>Mọi lệnh O(1) trên danh sách liên kết đôi có lính canh.</p>,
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
