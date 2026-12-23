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
        <Problem name="Sắp xếp theo cơ số" file={meta.problemFile}>
          <p>Cho n số nguyên không âm nhỏ hơn 10^9. In dãy sau khi sắp tăng dần, bằng thuật toán không so sánh hai phần tử với nhau.</p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n'}</M>; dòng 2 gồm <M>{'n'}</M> số.
          </p>
          <p>
            <b>Kết quả ra:</b> dãy đã sắp.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>; <M>{'0 \\le a_i < 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Mọi thuật toán chỉ dựa vào so sánh hai phần tử đều cần khoảng <M>{'n \\log_2 n'}</M> phép so sánh trong trường hợp xấu nhất. Muốn nhanh hơn phải dùng chính giá trị của phần tử.
          </p>
          <p>
            <b>Đếm phân phối (counting sort).</b> Khi giá trị nhỏ (từ 0 đến V), đếm mỗi giá trị xuất hiện bao nhiêu lần, cộng dồn để biết nhóm giá trị v bắt đầu ở đâu, rồi đặt từng phần tử
            vào chỗ của nhóm nó. Tốn <M>{'O(n + V)'}</M>.
          </p>
          <MB>{'\\text{start}[v] = \\#\\{\\, i : a_i < v \\,\\}'}</MB>
          <p>
            <b>Sắp xếp theo cơ số (radix sort).</b> Khi V lớn (tới 10^9), viết mỗi số trong cơ số B (ở đây B = 1000, mỗi số có 3 chữ số). Sắp ổn định bằng đếm phân phối theo chữ số thấp
            nhất, rồi chữ số kế tiếp, …, cuối cùng chữ số cao nhất.
          </p>
          <p>Giống sắp một xấp phiếu theo ngày sinh: chia theo ngày, gom lại; chia theo tháng, gom lại; chia theo năm, gom lại. Xong là đúng thứ tự.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Chế độ "Đếm phân phối" chạy một lượt với chữ số là chính giá trị. Chế độ "Theo cơ số 10" dùng cơ số 10 cho dễ nhìn (code bài thi dùng cơ số 1000, cùng thuật toán): chữ số đang xét
          của mỗi số nằm trong ngoặc. Ba hàng là đầu vào, mảng đếm và mảng kết quả.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Cơ số 10 với 170 45 75 90 802 24 2 66, dãy sau mỗi lượt (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input={'170 45 75 90 802 24 2 66'} opts={{ mode: 'radix' }} anchors={['dat']} cols={['lượt', 'a[i]', 'chữ số d']} caption="Mỗi phần tử được đặt theo chữ số của lượt đó" />
        <p className="prose-ctq">
          Sau lượt 1 (hàng đơn vị): 170 90 802 2 24 45 75 66. Sau lượt 2 (hàng chục): 802 2 24 45 66 170 75 90. Sau lượt 3 (hàng trăm): 2 24 45 66 75 90 170 802.
        </p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đếm phân phối đúng và ổn định.</b> Sau cộng dồn, cnt[d] là số phần tử có chữ số nhỏ hơn d, nên nhóm d chiếm đúng các ô cnt[d], …, cnt[d + 1] − 1. Duyệt a từ trái sang phải và
            đặt vào ô trống tiếp theo của nhóm, nên hai phần tử cùng chữ số giữ thứ tự cũ.
          </p>
          <p>
            <b>Cơ số đúng.</b> Bất biến: sau lượt t, dãy đã sắp theo t chữ số thấp nhất (xem t chữ số đó như một số). Lượt t + 1 sắp theo chữ số thứ t + 1: hai số khác chữ số này được xếp đúng
            theo nó; hai số cùng chữ số này giữ thứ tự cũ, mà thứ tự cũ đúng theo t chữ số thấp. Vậy dãy đúng theo t + 1 chữ số thấp.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi lượt <M>{'O(n + B)'}</M>; số lượt <M>{'k = \\lceil \\log_B V \\rceil'}</M>. Với <M>{'V = 10^9, B = 1000'}</M>: k = 3, tổng khoảng <M>{'3(2n + B)'}</M> phép tính. Bộ nhớ{' '}
            <M>{'O(n + B)'}</M> cho mảng kết quả và mảng đếm.
          </p>
          <ul>
            <li>C++: nhanh hơn std::sort khi n rất lớn (10^7), nhưng cần thêm một mảng n phần tử.</li>
            <li>Python: tính trước chữ số của mọi phần tử bằng list comprehension, rồi mới đếm và đặt (xem số đo).</li>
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
            Số âm: cộng thêm một hằng số để tất cả không âm, sắp xong trừ lại. Đếm phân phối đơn thuần (không cần ổn định) chỉ cần mảng đếm cnt[v] rồi in mỗi giá trị v đúng cnt[v] lần.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đặt phần tử theo thứ tự ngược mà không chỉnh cách đếm"
          why={<p>Duyệt a từ phải sang trái trong khi cnt[d] là vị trí đầu nhóm: các phần tử cùng nhóm bị đảo thứ tự, mất tính ổn định, radix sort sai.</p>}
          wrong={'for (int i = n - 1; i >= 0; i--) out[cnt[d(a[i])]++] = a[i];'}
          right={'for (int i = 0; i < n; i++) out[cnt[d(a[i])]++] = a[i];'}
        />
        <Mistake
          title="2. Sắp từ chữ số cao xuống thấp theo kiểu LSD"
          why={<p>Lượt cuối quyết định thứ tự chính. Nếu lượt cuối là hàng đơn vị, kết quả sắp theo hàng đơn vị chứ không theo giá trị.</p>}
          wrong={'for (long long exp = 1000000; exp >= 1; exp /= 1000) countingPass(...);'}
          right={'for (long long exp = 1; exp < 1000000000LL; exp *= 1000) countingPass(...);'}
        />
        <Mistake
          title="3. Mảng đếm thiếu một ô"
          why={<p>Code đếm vào cnt[d + 1] với d tới base − 1, nên cần base + 1 ô. Thiếu một ô thì ghi ra ngoài mảng.</p>}
          wrong={'vector<int> cnt(base, 0);'}
          right={'vector<int> cnt(base + 1, 0);'}
        />
        <Mistake
          title="4. Tràn exp trong vòng lặp"
          why={<p>exp kiểu int nhân lên 10^9 rồi 10^12 thì tràn, vòng lặp có thể không dừng. Dùng long long cho điều kiện dừng.</p>}
          wrong={'for (int exp = 1; exp <= 1000000000; exp *= 1000)'}
          right={'for (long long exp = 1; exp < 1000000000LL; exp *= 1000)'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Giá trị nằm trong khoảng nhỏ (điểm thi 0..10, tuổi, chữ cái): đếm phân phối O(n + V).</li>
            <li>n rất lớn (10^7) và giá trị nguyên giới hạn: radix sort nhanh hơn sắp xếp so sánh.</li>
            <li>Sắp xâu cùng độ dài, sắp theo nhiều khóa (năm, tháng, ngày): sắp ổn định theo khóa phụ trước, khóa chính sau.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Xếp hạng điểm thi',
              level: 'dễ',
              statement: <p>n ≤ 10^6 học sinh, điểm là số nguyên 0..100. In điểm theo thứ tự giảm dần.</p>,
              hints: [<>Mảng đếm 101 ô.</>],
              solution: <p>Đếm cnt[v], rồi in v từ 100 về 0, mỗi giá trị cnt[v] lần. O(n + 101).</p>,
            },
            {
              title: 'Sắp theo ngày sinh',
              level: 'trung bình',
              statement: <p>n ≤ 10^5 người, mỗi người có ngày, tháng, năm sinh. Sắp tăng dần theo ngày sinh, cùng ngày sinh thì giữ thứ tự nhập.</p>,
              hints: [<>Ba lượt đếm phân phối ổn định: theo ngày, rồi tháng, rồi năm.</>],
              solution: <p>Đếm phân phối theo ngày (31 ô), tháng (12 ô), năm (nén về 0..k). Mỗi lượt ổn định nên kết quả đúng và giữ thứ tự nhập.</p>,
            },
            {
              title: 'Khoảng cách lớn nhất',
              level: 'khó',
              statement: <p>Cho n ≤ 10^6 số nguyên dưới 10^9. Tìm hiệu lớn nhất giữa hai phần tử liên tiếp sau khi sắp, trong O(n).</p>,
              hints: [<>Radix sort rồi duyệt là O(n·3).</>, <>Hoặc chia [min, max] thành n − 1 khoảng đều: hiệu lớn nhất không nằm gọn trong một khoảng.</>],
              solution: <p>Cách 1: radix sort cơ số 1000 rồi duyệt hiệu kề nhau. Cách 2 (nguyên lý Dirichlet): mỗi khoảng chỉ cần nhớ min, max; đáp án là max của (min khoảng sau − max khoảng trước khác rỗng).</p>,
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
