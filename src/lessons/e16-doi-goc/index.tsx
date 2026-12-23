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
        <Problem name="Đổi gốc" file={meta.problemFile}>
          <p>Cho cây n đỉnh, mỗi cạnh dài 1. Với mỗi đỉnh v, tính tổng khoảng cách từ v tới mọi đỉnh khác. In n số trên một dòng.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Tính cho một gốc là bài QHĐ trên cây (E15). Làm lại cho cả n gốc tốn O(n²). Đổi gốc dùng hai lượt:</p>
          <ul>
            <li>
              <b>Lượt lên</b> (gốc 1): sz[v] là số đỉnh cây con v, <M>{'sub[v] = \\sum_c (sub[c] + sz[c])'}</M> là tổng khoảng cách từ v tới các đỉnh trong cây con. ans[1] = sub[1].
            </li>
            <li>
              <b>Lượt xuống</b>: đi từ cha p sang con v, sz[v] đỉnh gần thêm 1 bước, n − sz[v] đỉnh xa thêm 1 bước: <M>{'ans[v] = ans[p] - sz[v] + (n - sz[v])'}</M>.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Lượt lên tô từ lá về gốc, lượt xuống tô từ gốc ra lá. Bước cuối đánh dấu đỉnh có tổng nhỏ nhất.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'4\n1 2\n2 3\n2 4'} anchors={['len', 'goc', 'xuong']} cols={['v', 'cha', 'sz[v]', 'sub[cha]', 'ans[v]']} caption="Bốn đỉnh, đỉnh 2 nối với 1, 3, 4" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bỏ cạnh p − v, cây tách thành hai phần: cây con của v (sz[v] đỉnh) và phần còn lại (n − sz[v] đỉnh). Đường từ một đỉnh trong cây con v tới p luôn đi qua v, nên khoảng cách tới v ngắn hơn
            tới p đúng 1. Đường từ một đỉnh phần còn lại tới v luôn đi qua p, nên dài hơn đúng 1. Cộng lại được công thức lượt xuống.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Hai lượt, mỗi lượt O(n). Bộ nhớ O(n).</p>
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
          <p>Với bài "max" thay vì "tổng" (ví dụ khoảng cách xa nhất), lượt xuống cần thêm giá trị tốt nhất và nhì của các con, vì không thể "trừ" một phần tử khỏi max như với tổng.</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Lượt xuống duyệt sai chiều"
          why={<p>ans[p] chưa có khi tính ans[v] nếu duyệt ngược thứ tự BFS.</p>}
          wrong={'for (int i = n - 1; i >= 1; i--) ans[v] = ans[par[v]] - ...;'}
          right={'for (int i = 1; i < n; i++) ans[v] = ans[par[v]] - ...;'}
        />
        <Mistake
          title="2. Quên + sz[v] ở lượt lên"
          why={<p>Từ p, mỗi đỉnh trong cây con v xa thêm một cạnh p − v.</p>}
          wrong={'sub[p] += sub[v];'}
          right={'sub[p] += sub[v] + sz[v];'}
        />
        <Mistake
          title="3. Tràn int"
          why={<p>Cây là đường thẳng 2·10^5 đỉnh thì tổng ở đầu mút khoảng 2·10^10.</p>}
          wrong={'vector<int> ans(n + 1);'}
          right={'vector<long long> ans(n + 1);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Với mỗi đỉnh làm gốc / với mọi đỉnh v, tính ... trên cả cây": đổi gốc.</li>
            <li>Đáp án của con suy được từ đáp án của cha bằng một phép điều chỉnh O(1) (hoặc O(số con)).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Cạnh có trọng số',
              level: 'dễ',
              statement: <p>Cạnh p − v dài c. Tổng khoảng cách từ mỗi đỉnh.</p>,
              hints: [<>Mỗi bước dời gốc thay đổi c thay vì 1.</>],
              solution: <p>sub[p] += sub[v] + sz[v]·c; ans[v] = ans[p] + c·(n − 2·sz[v]).</p>,
            },
            {
              title: 'Xa nhất từ mỗi đỉnh',
              level: 'trung bình',
              statement: <p>Với mỗi đỉnh, khoảng cách tới đỉnh xa nhất.</p>,
              hints: [<>Lượt lên giữ nhánh sâu nhất và nhì; lượt xuống truyền "up[v]" là xa nhất đi qua cha.</>],
              solution: <p>up[v] = 1 + max(up[p], nhánh sâu nhất của p không đi qua v). Đáp án max(down[v], up[v]).</p>,
            },
            {
              title: 'Hướng cạnh',
              level: 'khó',
              statement: <p>Cây có hướng trên cạnh. Với mỗi gốc, cần đảo ít nhất bao nhiêu cạnh để mọi đỉnh đi được từ gốc?</p>,
              hints: [<>Dời gốc qua cạnh p − v chỉ đổi trạng thái đúng/sai của đúng cạnh đó.</>],
              solution: <p>ans[1] = số cạnh hướng lên; ans[v] = ans[p] ± 1 tùy cạnh p − v hướng xuống hay lên.</p>,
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
