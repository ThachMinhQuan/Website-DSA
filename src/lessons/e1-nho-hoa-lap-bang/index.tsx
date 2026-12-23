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
        <Problem name="Cầu thang" file={meta.problemFile}>
          <p>
            Cầu thang có n bậc. Mỗi bước, em leo được đúng <M>{'a_1, a_2, \\dots, a_k'}</M> bậc (các số khác nhau). Có bao nhiêu cách leo từ chân cầu thang (bậc 0) lên đúng bậc n? Hai cách khác
            nhau nếu dãy độ dài các bước khác nhau. In kết quả chia lấy dư cho <M>{'10^9 + 7'}</M>.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 10^5'}</M>, <M>{'1 \\le k \\le 10'}</M>, <M>{'1 \\le a_j \\le 10^5'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Nhìn vào <b>bước cuối cùng</b>. Nếu nó dài s thì ngay trước đó em đứng ở bậc i − s, và từ bậc 0 tới bậc i − s có f(i − s) cách. Các độ dài s khác nhau cho các cách khác nhau, nên
          </p>
          <p className="text-center">
            <M>{'f(0) = 1, \\qquad f(i) = \\sum_{a_j \\le i} f(i - a_j).'}</M>
          </p>
          <p>Có ba cách biến công thức này thành chương trình:</p>
          <ul>
            <li>
              <b>Đệ quy thường</b>: viết thẳng hàm f gọi lại chính nó. Đúng nhưng cùng một f(i) bị tính lại vô số lần: số lời gọi tăng theo hàm mũ.
            </li>
            <li>
              <b>Nhớ hóa (memoization)</b>: vẫn đệ quy, nhưng lưu f(i) vào mảng sau lần tính đầu; lần sau gặp lại thì trả ngay. Cây gọi bị cắt còn khoảng n·k nút.
            </li>
            <li>
              <b>Lập bảng (tabulation)</b>: bỏ đệ quy, điền f[0], f[1], ..., f[n] bằng vòng lặp theo thứ tự tăng dần. Đây là cách trong code.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Đổi "Cách tính" để so ba cách trên cùng dữ liệu. Ở chế độ đệ quy thường, nút gạch chéo là lời gọi lặp lại; ở chế độ nhớ hóa, những lời gọi đó trả ngay giá trị đã lưu.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['co-so', 'cong']} cols={['i', 'f[i]']} caption="Ví dụ 2: bước 1, 3, 5; n = 7" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mỗi cách leo lên bậc i có đúng một bước cuối. Chia các cách theo độ dài bước cuối thành k nhóm rời nhau; nhóm có bước cuối s đúng bằng các cách lên bậc i − s (bỏ bước cuối). Cộng các
            nhóm được công thức. Đây là hai tính chất làm nên quy hoạch động:
          </p>
          <ul>
            <li>
              <b>Bài toán con gối nhau</b>: f(i − 1) và f(i − 2) cùng cần f(i − 3)... nên lưu lại có lợi.
            </li>
            <li>
              <b>Cấu trúc con tối ưu / đầy đủ</b>: đáp án bài lớn dựng được từ đáp án các bài nhỏ.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Lập bảng và nhớ hóa: n + 1 ô, mỗi ô k phép cộng: O(n·k) thời gian, O(n) bộ nhớ. Đệ quy thường với bước 1, 2 có số lời gọi cỡ <M>{'1.62^n'}</M>: n = 50 đã hơn 10^10 lời gọi.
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
          maxHeight="30rem"
        />
        <Callout>
          <p>
            Bản nhớ hóa trong C++: <code>long long nho[N]; bool co[N];</code> và hàm <code>f(i)</code> trả <code>nho[i]</code> nếu <code>co[i]</code>. Với n = 10^5, đệ quy sâu 10^5 tầng vẫn chạy
            được trong C++ nhưng Python mặc định chỉ cho 1000 tầng: đó là lý do code dùng lập bảng.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên trường hợp cơ sở f[0] = 1"
          why={<p>Để f[0] = 0 thì mọi ô đều bằng 0. "Không bước nào" là một cách.</p>}
          wrong={'vector<long long> f(n + 1, 0);'}
          right={'vector<long long> f(n + 1, 0);\nf[0] = 1;'}
        />
        <Mistake
          title="2. Truy cập chỉ số âm"
          why={<p>Bước dài hơn bậc hiện tại thì i − s &lt; 0: đọc ngoài mảng.</p>}
          wrong={'for (int s : a) f[i] += f[i - s];'}
          right={'for (int s : a) if (s <= i) f[i] += f[i - s];'}
        />
        <Mistake
          title="3. Lấy mod ở cuối thay vì mỗi phép cộng"
          why={<p>f[i] tăng theo hàm mũ, tràn long long rất nhanh. Phải mod ngay sau mỗi lần cộng.</p>}
          wrong={'f[i] += f[i - s];\n...\ncout << f[n] % MOD;'}
          right={'f[i] = (f[i] + f[i - s]) % MOD;'}
        />
        <Mistake
          title="4. Nhớ hóa nhưng không kiểm tra trước khi tính"
          why={<p>Lưu kết quả mà không đọc lại thì vẫn là đệ quy hàm mũ.</p>}
          wrong={'long long f(int i) {\n    if (i == 0) return 1;\n    long long r = 0; ...\n    return nho[i] = r;\n}'}
          right={'long long f(int i) {\n    if (i == 0) return 1;\n    if (co[i]) return nho[i];\n    long long r = 0; ...\n    co[i] = true;\n    return nho[i] = r;\n}'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đệ quy tự nhiên nhưng đối số chỉ có ít giá trị khác nhau (ở đây n + 1): nhớ hóa ngay.</li>
            <li>"Đếm số cách", "có bao nhiêu cách", kết quả mod 10^9 + 7: gần như chắc chắn là quy hoạch động.</li>
            <li>Khi đã biết thứ tự tính (ô nhỏ trước), chuyển sang lập bảng để tránh đệ quy sâu.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Bậc hỏng',
              level: 'dễ',
              statement: <p>Một số bậc bị hỏng, không được đặt chân lên. Đếm số cách lên bậc n.</p>,
              hints: [<>Bậc hỏng thì f[i] = 0.</>],
              solution: <p>Sau khi tính f[i], nếu i hỏng thì gán f[i] = 0. O(n·k).</p>,
            },
            {
              title: 'Ít bước nhất',
              level: 'dễ',
              statement: <p>Thay vì đếm, tìm số bước ít nhất để lên bậc n (hoặc −1).</p>,
              hints: [<>Thay tổng bằng min, cơ sở g[0] = 0.</>],
              solution: <p>g[i] = min(g[i − s] + 1). Chính là đổi tiền ở D3.</p>,
            },
            {
              title: 'Không hai bước 2 liên tiếp',
              level: 'trung bình',
              statement: <p>Bước 1 hoặc 2, nhưng không được bước 2 hai lần liền nhau. Đếm số cách.</p>,
              hints: [<>Thêm chiều trạng thái: bước cuối là 1 hay 2.</>],
              solution: <p>f1[i] = f1[i−1] + f2[i−1]; f2[i] = f1[i−2]. O(n).</p>,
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
