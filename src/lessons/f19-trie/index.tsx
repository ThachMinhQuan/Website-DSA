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
        <Problem name="Từ điển gợi ý" file={meta.problemFile}>
          <p>Một bộ gõ ghi lại các từ người dùng đã gõ. Có q thao tác, mỗi thao tác là số t và một xâu s gồm chữ thường:</p>
          <ul>
            <li>
              <code>1 s</code>: ghi thêm từ s (một từ có thể được ghi nhiều lần);
            </li>
            <li>
              <code>2 s</code>: in số từ đã ghi có tiền tố s (tính cả số lần lặp);
            </li>
            <li>
              <code>3 s</code>: in số lần từ s đã được ghi.
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 10<sup>5</sup>; tổng độ dài các xâu ≤ 10<sup>6</sup>; có ít nhất một thao tác loại 2 hoặc 3.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Hãy nghĩ tới mục lục của một cuốn từ điển giấy: lật tới vần "b", trong đó tìm "ba", rồi "ban". Các từ cùng tiền tố nằm chung một chỗ. Trie (cây tiền tố) làm đúng như thế: mỗi nút là một tiền
            tố, mỗi cạnh mang một chữ cái, đi từ gốc theo các chữ của từ là đọc dần từ đó.
          </p>
          <p>Mỗi nút giữ hai con số:</p>
          <ul>
            <li>
              <b>đi qua</b>: số từ đã ghi có tiền tố của nút (mỗi lần ghi một từ, mọi nút trên đường đi được tăng 1);
            </li>
            <li>
              <b>kết thúc</b>: số từ dừng đúng ở nút.
            </li>
          </ul>
          <p>Câu hỏi đi theo xâu s; nếu thiếu cạnh thì đáp án 0, nếu tới được nút thì đọc con số tương ứng.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'7\n1 bao\n1 ban\n1 bao\n2 ba\n3 bao\n2 bam\n3 b'} anchors={['tao', 'qua', 'ket-thuc', 'tien-to', 'dung-tu']} cols={['tiền tố', 'đi qua', 'kết thúc', 'đáp án']} caption="Ví dụ 1: các nút được tạo, được đi qua và các câu trả lời" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mỗi tiền tố p ứng với đúng một đường đi từ gốc (đọc lần lượt các chữ của p), nên ứng với nhiều nhất một nút. Từ w có tiền tố p khi và chỉ khi đường đi của w đi qua nút của p. Khi ghi w, ta tăng
            "đi qua" ở mọi nút trên đường của w, nên "đi qua" của nút p đúng bằng số lần ghi các từ có tiền tố p. Lập luận tương tự cho "kết thúc".
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi thao tác O(|s|), tổng O(L) với L là tổng độ dài. Bộ nhớ: tối đa L + 1 nút; bản C++ dùng mảng 26 ô mỗi nút nên khoảng 26·4·10<sup>6</sup> byte ≈ 104 MB ở giới hạn lớn nhất, vẫn dưới 256
            MB. Bản Python dùng từ điển ở mỗi nút, chỉ lưu cạnh có thật.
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
            Lưu ý <code>nxt.push_back</code> có thể cấp phát lại vùng nhớ: đừng giữ tham chiếu <code>auto &amp;row = nxt[u]</code> qua lệnh push_back. Mã trên luôn truy cập lại <code>nxt[u][c]</code> nên an
            toàn.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chỉ tăng đếm ở nút cuối"
          why={<p>Câu hỏi tiền tố cần biết số từ đi qua mỗi nút; tăng ở nút cuối chỉ cho biết số từ kết thúc.</p>}
          wrong={'for (char ch : s) u = nxt[u][ch - \'a\'];\ncnt[u]++;'}
          right={'for (char ch : s) {\n    u = nxt[u][ch - \'a\'];\n    pass[u]++;\n}\nendc[u]++;'}
        />
        <Mistake
          title="2. Câu hỏi tự tạo nút"
          why={<p>Dùng chung hàm "đi, thiếu thì tạo" cho câu hỏi làm cây phình ra và không phân biệt được "chưa có".</p>}
          wrong={'if (!nxt[u][c]) nxt[u][c] = newNode();  // trong câu hỏi'}
          right={'u = nxt[u][c];\nif (!u) break;  // thiếu cạnh: đáp án 0'}
        />
        <Mistake
          title="3. Giữ tham chiếu qua push_back"
          why={<p>vector cấp phát lại khi lớn lên, tham chiếu cũ trỏ vào vùng nhớ đã giải phóng.</p>}
          wrong={'auto &row = nxt[u];\nif (!row[c]) { row[c] = nxt.size(); nxt.push_back({}); }'}
          right={'if (!nxt[u][c]) {\n    nxt[u][c] = nxt.size();\n    nxt.push_back({});\n}'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Nhiều xâu, câu hỏi về tiền tố chung: đếm, gợi ý, tiền tố chung dài nhất.</li>
            <li>Kiểm tra từ có trong từ điển khi đọc từng chữ (tách xâu thành các từ, QHĐ trên xâu kết hợp Trie).</li>
            <li>Bài XOR trên số nguyên: Trie trên các bit (F20).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tiền tố chung dài nhất',
              level: 'dễ',
              statement: <p>Cho n từ, tìm độ dài tiền tố chung dài nhất của cả n từ.</p>,
              hints: [<>Đi từ gốc khi nút có số đi qua bằng n.</>],
              solution: <p>Thêm cả n từ, rồi đi xuống chừng nào có con mà số đi qua của con bằng n.</p>,
            },
            {
              title: 'Gợi ý nhỏ nhất',
              level: 'trung bình',
              statement: <p>Với mỗi tiền tố, in từ nhỏ nhất theo thứ tự từ điển có tiền tố đó.</p>,
              hints: [<>Từ nút của tiền tố, đi xuống chữ nhỏ nhất cho tới khi gặp nút kết thúc.</>],
              solution: <p>Đi theo cạnh nhỏ nhất có sẵn; dừng ở nút kết thúc đầu tiên. O(|tiền tố| + độ dài đáp án · 26).</p>,
            },
            {
              title: 'Danh bạ hợp lệ',
              level: 'dễ',
              statement: <p>Danh sách số điện thoại là hợp lệ nếu không số nào là tiền tố của số khác. Kiểm tra.</p>,
              hints: [<>Một số không hợp lệ khi nút cuối của nó có con, hoặc khi đường đi gặp một nút kết thúc.</>],
              solution: <p>Thêm tất cả rồi kiểm tra: tồn tại nút kết thúc có số đi qua lớn hơn số kết thúc thì không hợp lệ.</p>,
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
