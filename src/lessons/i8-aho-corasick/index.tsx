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
        <Problem name="Từ khoá" file={meta.problemFile}>
          <p>
            Bộ lọc tin nhắn có k từ khoá. Với văn bản T, hãy đếm số lần mỗi từ khoá xuất hiện trong T (mọi vị trí, được chồng nhau). Các từ khoá có thể trùng nhau, hoặc là một phần của nhau.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là k; k dòng tiếp theo, mỗi dòng một từ khoá; dòng cuối là T. Chỉ có chữ thường. <b>Kết quả ra:</b> k dòng, dòng thứ p là số lần từ khoá p xuất hiện.
          </p>
          <p>
            <b>Ràng buộc:</b> tổng độ dài các từ khoá L ≤ 10<sup>5</sup>, 1 ≤ |T| ≤ 10<sup>5</sup>, mỗi từ khoá dài ít nhất 1.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Chạy KMP (I4) riêng cho từng từ khoá tốn k lượt đi văn bản. Aho-Corasick gộp mọi từ khoá vào một máy duy nhất, đi văn bản đúng một lần:</p>
          <ul>
            <li>
              <b>Trie:</b> mỗi nút là một tiền tố của một từ khoá. Đi theo văn bản trên trie là đang khớp một tiền tố nào đó.
            </li>
            <li>
              <b>Liên kết lùi fail(u):</b> nút ứng với hậu tố thật dài nhất của xâu(u) mà cũng có trong trie, giống π của KMP nhưng trên cây. Gặp ký tự không có cạnh thì lùi theo fail thay vì bắt đầu lại.
            </li>
            <li>
              <b>Đếm:</b> dừng ở u nghĩa là mọi xâu trên chuỗi u → fail(u) → fail(fail(u)) → … đều vừa kết thúc ở đây. Đếm số lần dừng ở từng nút, rồi cộng dồn theo liên kết lùi một lượt ở cuối.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['lien-ket']} cols={['nút', 'fail']} caption="Ví dụ 1: liên kết lùi của từng nút, theo thứ tự BFS" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bất biến khi đi văn bản: sau khi đọc T[0..i], nút hiện tại là hậu tố dài nhất của T[0..i] có trong trie. Đọc thêm c: hậu tố dài nhất mới là (một hậu tố của cái cũ) + c. Các hậu tố của xâu(cur) có
            trong trie, từ dài đến ngắn, chính là cur, fail(cur), fail(fail(cur)), …; ta đi chuỗi đó đến nút đầu tiên có con c. Công thức dựng fail(v) với v = con theo c của u là cùng lập luận áp dụng cho
            xâu(u).
          </p>
          <p>
            Một từ khoá w kết thúc ở vị trí i khi và chỉ khi w là hậu tố của T[0..i] và có trong trie, tức là nút của w nằm trên chuỗi fail của nút hiện tại. Cộng dồn cnt dọc liên kết lùi (từ sâu đến nông)
            đếm đúng điều đó.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Trie có ≤ L + 1 nút. Dựng fail: với mỗi từ khoá, độ sâu của fail dọc đường đi của nó tăng tối đa 1 mỗi bước và giảm mỗi lần lùi, nên tổng O(L). Đi văn bản: tương tự KMP, tổng số lần lùi ≤ |T|.
            Cộng dồn O(L). Tổng O(L + |T|) thời gian; bộ nhớ O(L·26) với mảng con cố định (C++), O(L) với map (Python).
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
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Nhiều bài dùng biến thể "automat đầy đủ": điền sẵn go[u][c] cho mọi c (thiếu cạnh thì go[u][c] = go[fail(u)][c]) trong lúc BFS. Khi đó đi văn bản không cần vòng while, và automat dùng được cho
            QHĐ trên trạng thái (đếm xâu độ dài n không chứa từ khoá nào).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cho con của gốc lùi về chính nó"
          why={<p>Với v là con của gốc theo c, công thức chung tìm ch[0][c] = v: fail(v) = v, vòng lặp vô hạn khi đi văn bản.</p>}
          wrong={'int f = fail[u];  // u = gốc\nfail[v] = ch[f][x];  // = v'}
          right={'if (u == 0) fail[v] = 0;\nelse { /* lùi từ fail[u] */ }'}
        />
        <Mistake
          title="2. Chỉ đếm ở nút hiện tại"
          why={<p>Từ khoá là hậu tố của nút đang đứng (ví dụ "on" khi đứng ở "con") bị bỏ sót.</p>}
          wrong={'cnt[cur]++;\n// in cnt[endNode[p]] luôn'}
          right={'cnt[cur]++;\n// sau khi đi hết T:\nfor (i = m - 1; i > 0; i--) cnt[fail[order[i]]] += cnt[order[i]];'}
        />
        <Mistake
          title="3. Cộng dồn theo thứ tự tạo nút"
          why={<p>Thứ tự tạo nút không bảo đảm nút sâu đứng sau nút nông; cnt chưa đủ đã bị cộng đi. Phải dùng BFS ngược.</p>}
          wrong={'for (int u = m - 1; u > 0; u--) cnt[fail[u]] += cnt[u];'}
          right={'for (int i = m - 1; i > 0; i--) {\n    int u = order[i];  // thứ tự BFS\n    cnt[fail[u]] += cnt[u];\n}'}
        />
        <Mistake
          title="4. Đi chuỗi fail ở mỗi ký tự để đếm"
          why={<p>Đúng nhưng chậm: T = aaa…, từ khoá a, aa, aaa, … thì mỗi ký tự đi chuỗi fail dài, O(|T|·L).</p>}
          wrong={'for (int v = cur; v; v = fail[v]) if (isEnd[v]) ans[v]++;'}
          right={'cnt[cur]++;  // cộng dồn một lần ở cuối'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Nhiều mẫu cùng tìm trong một văn bản: Aho-Corasick.</li>
            <li>Đếm/tối ưu xâu độ dài n không chứa (hoặc phải chứa) các xâu cấm: QHĐ trên trạng thái automat Aho-Corasick.</li>
            <li>Một mẫu duy nhất: KMP hoặc hàm Z là đủ.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Có chứa từ cấm không',
              level: 'dễ',
              statement: <p>Văn bản có chứa ít nhất một từ khoá nào không?</p>,
              hints: [<>Đánh dấu nút "có từ khoá là hậu tố": bad[v] = isEnd[v] || bad[fail(v)].</>],
              solution: <p>Tính bad theo BFS, đi văn bản, gặp nút bad thì trả lời có. O(L + |T|).</p>,
            },
            {
              title: 'Đếm xâu sạch',
              level: 'khó',
              statement: <p>Đếm số xâu độ dài n trên {'{a, b}'} không chứa từ khoá nào (mod 10^9 + 7), n ≤ 1000, L ≤ 100.</p>,
              hints: [<>Trạng thái QHĐ là nút của automat đầy đủ.</>],
              solution: <p>dp[i][u] = số xâu dài i dừng ở nút u không qua nút bad; chuyển theo go[u][c]. O(n·L·2).</p>,
            },
            {
              title: 'Xoá từ khoá lặp lại',
              level: 'khó',
              statement: <p>Lặp lại: tìm lần xuất hiện sớm nhất của bất kỳ từ khoá nào và xoá nó, cho đến khi không còn. In văn bản cuối.</p>,
              hints: [<>Dùng ngăn xếp các ký tự cùng trạng thái automat tại mỗi ký tự.</>],
              solution: <p>Đẩy ký tự và trạng thái; khi trạng thái kết thúc một từ khoá dài len, bật len phần tử và tiếp tục từ trạng thái trên đỉnh. O(L + |T|).</p>,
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
