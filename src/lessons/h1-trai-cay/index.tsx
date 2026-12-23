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
        <Problem name="Thi đua" file={meta.problemFile}>
          <p>
            Công ty có n người, người 1 là giám đốc; n − 1 cặp u v cho biết u và v là cấp trên, cấp dưới trực tiếp của nhau (tạo thành cây gốc 1). Người v có điểm thi đua a<sub>v</sub>. Nhóm của v gồm v
            và mọi người dưới quyền v (trực tiếp hay gián tiếp). Xử lý q yêu cầu:
          </p>
          <ul>
            <li>
              <code>1 v x</code>: cộng x vào điểm của người v;
            </li>
            <li>
              <code>2 v</code>: in tổng điểm của nhóm v.
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 10<sup>5</sup>; |a<sub>v</sub>|, |x| ≤ 10<sup>9</sup>; có ít nhất một yêu cầu loại 2.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Duyệt cả cây con mỗi lần hỏi tốn O(n), tổng O(n · q) = 10<sup>10</sup>: quá chậm. Mẹo: <b>đánh số đỉnh theo thứ tự DFS</b>. Khi DFS vào v, ta đánh số tin[v]; sau đó DFS đi hết cây con của v
            rồi mới quay ra, nên các đỉnh trong cây con nhận các số <b>liên tiếp</b> ngay sau tin[v]. Gọi tout[v] là số lớn nhất được đánh khi rời v: cây con của v chính là đoạn [tin[v], tout[v]].
          </p>
          <p>
            Đặt điểm của v vào ô tin[v] của một mảng. Bài toán về cây thành bài toán về mảng: cộng vào một ô và hỏi tổng một đoạn, làm bằng cây Fenwick (F13) trong O(log n) mỗi yêu cầu.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['goc', 'vao', 'ra', 'hoi']} cols={['u', 'v', 'timer', 'tin[u]', 'tout[u]']} caption="Ví dụ 1: DFS đánh số rồi trả lời các yêu cầu loại 2" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            DFS vào v ở thời điểm tin[v]. Từ đó tới lúc rời v, DFS chỉ đi trong cây con của v (nó chỉ quay lên cha của v sau khi rời v), và đi hết cây con đó. Vậy các số tin[v], tin[v] + 1, ..., tout[v]
            được đánh đúng cho các đỉnh của cây con v, không thiếu, không thừa.
          </p>
          <p>Hệ quả: u nằm trong cây con của v khi và chỉ khi tin[v] ≤ tin[u] ≤ tout[v]. Kiểm tra quan hệ tổ tiên chỉ mất O(1).</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>DFS O(n), dựng Fenwick O(n) (Python) hoặc O(n log n) (C++), mỗi yêu cầu O(log n). Tổng O((n + q) log n), bộ nhớ O(n).</p>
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
            DFS viết bằng ngăn xếp: <code>it[u]</code> nhớ đã xét tới láng giềng thứ mấy của u. Gặp láng giềng mới thì đi xuống (đánh tin), hết láng giềng thì rời u (đánh tout). Cách này chạy được cây
            hình đường dài 10<sup>5</sup> đỉnh mà không lo tràn ngăn xếp.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cộng vào ô v thay vì ô tin[v]"
          why={<p>Sau khi trải, người v nằm ở ô tin[v]. Dùng nhầm chỉ số v thì đoạn [tin, tout] cộng sai người.</p>}
          wrong={'add(v, x);'}
          right={'add(tin[v], x);'}
        />
        <Mistake
          title="2. Lấy tout là số của con cuối cùng"
          why={<p>Con cuối của v có thể còn cây con riêng; tout[v] phải là số lớn nhất trong cả cây con, tức timer lúc rời v.</p>}
          wrong={'tout[v] = tin[lastChild];'}
          right={'tout[u] = timer;  // lúc rời u'}
        />
        <Mistake
          title="3. Tổng tràn int"
          why={<p>Tổng tới 10<sup>5</sup> người, mỗi người có thể được cộng nhiều lần 10<sup>9</sup>: vượt xa 2·10<sup>9</sup>.</p>}
          wrong={'vector<int> bit;'}
          right={'vector<long long> bit;'}
        />
        <Mistake
          title="4. DFS đệ quy trong Python không nâng giới hạn"
          why={<p>Cây đường thẳng sâu 10<sup>5</sup> tầng: Python báo RecursionError ngay từ tầng 1000.</p>}
          wrong={'def dfs(u):\n    for v in adj[u]:\n        if v != par[u]: dfs(v)'}
          right={'st = [1]\nwhile st:\n    u = st[-1]\n    # xét láng giềng kế tiếp hoặc rời u'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Truy vấn "cả cây con của v" (tổng, max, đếm, gán) xen kẽ cập nhật: trải cây rồi dùng Fenwick hoặc cây phân đoạn.</li>
            <li>Hỏi "u có phải tổ tiên của v": so tin, tout trong O(1).</li>
            <li>Đếm "số đỉnh trong cây con có tính chất X": trải cây rồi đưa về bài đếm trên đoạn (offline, Mo, cây trộn).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Thưởng cả nhóm',
              level: 'trung bình',
              statement: <p>Yêu cầu "1 v x" cộng x cho mọi người trong nhóm v; "2 v" hỏi điểm của riêng người v.</p>,
              hints: [<>Cộng đoạn, hỏi điểm: Fenwick trên mảng hiệu.</>],
              solution: <p>add(tin[v], x), add(tout[v] + 1, −x); điểm của v = a[v] + pre(tin[v]).</p>,
            },
            {
              title: 'Đổi cấp trên',
              level: 'khó',
              statement: <p>Hỏi đường từ gốc đến v có tổng điểm bao nhiêu, kèm cập nhật điểm một người.</p>,
              hints: [<>Cập nhật điểm của u ảnh hưởng tới mọi đỉnh trong cây con u.</>],
              solution: <p>Đặt a[u] cộng vào cả đoạn [tin[u], tout[u]] (mảng hiệu); tổng đường từ gốc tới v là giá trị tại ô tin[v].</p>,
            },
            {
              title: 'Số màu khác nhau trong cây con',
              level: 'khó',
              statement: <p>Mỗi đỉnh có một màu, hỏi nhiều lần số màu khác nhau trong cây con v (không cập nhật).</p>,
              hints: [<>Sau khi trải, đây là bài "số giá trị khác nhau trên đoạn".</>],
              solution: <p>Xử lý offline theo đầu phải của đoạn, Fenwick giữ vị trí xuất hiện cuối của mỗi màu; hoặc gộp nhỏ vào lớn (bài H5).</p>,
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
