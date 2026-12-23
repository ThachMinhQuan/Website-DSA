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
        <Problem name="Sổ tay" file={meta.problemFile}>
          <p>
            Một dòng ghi chép gồm chữ cái thường và dấu cách; giữa các từ có thể có nhiều dấu cách, đầu và cuối dòng cũng có thể có. In ra ba dòng: số từ; số từ đối xứng (đọc xuôi hay ngược như nhau); chữ cái
            xuất hiện nhiều nhất cùng số lần (nếu nhiều chữ bằng nhau, in chữ đứng trước trong bảng chữ cái).
          </p>
          <p>
            <b>Ràng buộc:</b> dòng dài 1..10<sup>5</sup> ký tự, có ít nhất một chữ cái.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Ba câu hỏi, chỉ cần một lượt duyệt dòng:</p>
          <ul>
            <li>
              <b>Tách từ:</b> chỉ số i chạy qua dòng. Gặp dấu cách thì bỏ qua; gặp chữ thì cho j chạy tới dấu cách kế tiếp (hoặc hết dòng): [i, j) là một từ, rồi đặt i = j.
            </li>
            <li>
              <b>Tần suất:</b> mảng cnt 26 ô; chữ c tăng ô c − 'a'. Làm luôn khi j đi qua từ.
            </li>
            <li>
              <b>Đối xứng:</b> hai con trỏ l ở đầu từ, r ở cuối từ, so s[l] với s[r] rồi tiến vào giữa.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['tach', 'doi-xung', 'tan-suat', 'in']} cols={['từ', 'số từ', 'l', 'r', 'chữ', 'số lần']} caption="Ví dụ 2: ba từ, không từ nào đối xứng" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mỗi từ là một đoạn chữ liên tiếp lớn nhất. Vòng ngoài chỉ dừng ở chữ đầu tiên sau một chuỗi dấu cách, vòng trong đi hết đoạn chữ đó, nên mỗi đoạn được đếm đúng một lần. Từ đối xứng khi và chỉ khi
            mọi cặp đối xứng qua giữa bằng nhau, đúng là các cặp (l, r) mà hai con trỏ đi qua.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi ký tự được i hoặc j đi qua một lần và được l, r xét tối đa một lần: O(n). Bộ nhớ O(n) cho xâu, O(26) cho bảng đếm.</p>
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
            Đọc cả dòng bằng <code>getline</code> (C++) hoặc <code>readline</code> (Python) để giữ dấu cách. Tệp tạo trên Windows có thể có <code>\r</code> ở cuối dòng: bỏ nó trước khi xử lý.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đếm từ bằng số dấu cách + 1"
          why={<p>Sai ngay khi có dấu cách thừa ở đầu, cuối hoặc nhiều dấu cách liền nhau.</p>}
          wrong={'words = count(s.begin(), s.end(), \' \') + 1;'}
          right={'// đếm số lần bắt đầu một đoạn chữ\nif (s[i] != \' \' && (i == 0 || s[i - 1] == \' \')) words++;'}
        />
        <Mistake
          title="2. Đọc bằng cin >> s"
          why={<p>cin dừng ở dấu cách: chỉ đọc được từ đầu tiên.</p>}
          wrong={'string s; cin >> s;'}
          right={'string s; getline(cin, s);'}
        />
        <Mistake
          title="3. Quên \\r cuối dòng"
          why={<p>Tệp kiểu Windows: ký tự \r bị coi là một phần của từ cuối, từ "aba\r" không còn đối xứng.</p>}
          wrong={'getline(cin, s);'}
          right={'getline(cin, s);\nif (!s.empty() && s.back() == \'\\r\') s.pop_back();'}
        />
        <Mistake
          title="4. Hoà mà lấy chữ sau"
          why={<p>Dùng &gt;= khi tìm max sẽ giữ chữ gặp sau cùng.</p>}
          wrong={'if (cnt[c] >= cnt[best]) best = c;'}
          right={'if (cnt[c] > cnt[best]) best = c;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Xâu trên bảng chữ nhỏ (chữ thường, chữ số): bảng đếm cố định thay cho map.</li>
            <li>So hai đầu của một đoạn: hai con trỏ tiến vào giữa.</li>
            <li>Dữ liệu là văn bản tự do: đọc cả dòng, tự tách từ để kiểm soát dấu cách.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chuẩn hoá',
              level: 'dễ',
              statement: <p>In lại dòng sao cho giữa hai từ đúng một dấu cách, không có dấu cách ở đầu và cuối.</p>,
              hints: [<>Tách từ như bài chính rồi ghép.</>],
              solution: <p>Thu các từ vào mảng, in nối bằng một dấu cách.</p>,
            },
            {
              title: 'Đảo chữ',
              level: 'dễ',
              statement: <p>Hai từ có phải là hoán vị chữ cái của nhau không?</p>,
              hints: [<>So hai bảng đếm.</>],
              solution: <p>Đếm tần suất của từng từ vào mảng 26 ô, so hai mảng.</p>,
            },
            {
              title: 'Đối xứng khi bỏ một chữ',
              level: 'trung bình',
              statement: <p>Từ có thể thành đối xứng nếu xoá tối đa một chữ không?</p>,
              hints: [<>Hai con trỏ đến chỗ khác nhau đầu tiên.</>],
              solution: <p>Gặp s[l] ≠ s[r] thì thử bỏ s[l] hoặc bỏ s[r], kiểm tra đoạn còn lại có đối xứng không. O(k).</p>,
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
