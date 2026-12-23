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
        <Problem name="Tổng hình chữ nhật" file={meta.problemFile}>
          <p>
            Cho lưới số nguyên <M>{'n \\times m'}</M>. Trả lời <M>{'q'}</M> truy vấn: tổng các ô trong hình chữ nhật có góc trên trái <M>{'(r_1, c_1)'}</M> và góc dưới phải{' '}
            <M>{'(r_2, c_2)'}</M> (hàng, cột đánh số từ 1).
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n, m, q'}</M>; <M>{'n'}</M> dòng tiếp, mỗi dòng <M>{'m'}</M> số; <M>{'q'}</M> dòng cuối, mỗi dòng <M>{'r_1\\ c_1\\ r_2\\ c_2'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng, mỗi dòng một tổng.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n, m \\le 500'}</M>; <M>{'q \\le 10^5'}</M>; <M>{'|a_{ij}| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cộng thẳng mỗi truy vấn tốn tới <M>{'nm = 2{,}5 \\cdot 10^5'}</M> phép cộng; <M>{'10^5'}</M> truy vấn là <M>{'2{,}5 \\cdot 10^{10}'}</M>. Cần tính trước một bảng để mỗi truy vấn chỉ
            tốn vài phép tính.
          </p>
          <p>
            <b>Một chiều.</b> <M>{'S_0 = 0,\\ S_i = a_1 + \\dots + a_i'}</M>. Tổng đoạn <M>{'[l, r]'}</M> là <M>{'S_r - S_{l-1}'}</M>: lấy tổng tới r, bỏ phần trước l.
          </p>
          <p>
            <b>Hai chiều.</b> <M>{'P_{i,j}'}</M> là tổng hình chữ nhật từ góc <M>{'(1,1)'}</M> tới <M>{'(i,j)'}</M>, với hàng 0 và cột 0 bằng 0. Dựng và hỏi đều theo bao hàm loại trừ (bài
            A14):
          </p>
          <MB>{'P_{i,j} = a_{i,j} + P_{i-1,j} + P_{i,j-1} - P_{i-1,j-1}'}</MB>
          <MB>{'\\text{tổng}(r_1, c_1, r_2, c_2) = P_{r_2,c_2} - P_{r_1-1,c_2} - P_{r_2,c_1-1} + P_{r_1-1,c_1-1}'}</MB>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Pha dựng: ô P đang tính có viền dày, hai ô được cộng có viền gạch, ô bị trừ chấm mờ. Pha truy vấn: hình chữ nhật được tô bên lưới a, bốn góc dùng tới được tô bên bảng P. Bộ "Một
          hàng" cho thấy mảng cộng dồn một chiều là trường hợp riêng.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Lưới 3 × 4 của ví dụ 1, bảng P sau khi dựng (sinh từ mô phỏng, mỗi dòng một ô):</p>
        <HandTrace def={sim} input={'3 4 3\n1 2 3 4\n5 6 7 8\n9 10 11 12\n2 2 3 3\n1 1 3 4\n2 4 2 4'} anchors={['dung']} cols={['i', 'j', 'a[i][j]', 'P[i][j]']} caption="Các ô của P theo thứ tự tính" />
        <p className="prose-ctq">Truy vấn (2,2)–(3,3): P[3][3] − P[1][3] − P[3][1] + P[1][1] = 54 − 6 − 15 + 1 = 34 = 6 + 7 + 10 + 11.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Công thức dựng.</b> Gọi R(i, j) là tập các ô của hình (1,1)–(i,j). R(i, j) = {'{'}(i, j){'}'} ∪ R(i−1, j) ∪ R(i, j−1), và R(i−1, j) ∩ R(i, j−1) = R(i−1, j−1). Theo bao hàm loại
            trừ, tổng của hợp bằng tổng từng phần trừ phần giao.
          </p>
          <p>
            <b>Công thức truy vấn.</b> Hình cần tìm = R(r2, c2) bỏ đi R(r1−1, c2) (dải phía trên) và R(r2, c1−1) (dải bên trái). Hai dải này giao nhau đúng ở R(r1−1, c1−1), bị trừ hai lần nên
            cộng lại một lần. Khi r1 = 1 hoặc c1 = 1, các ô hàng 0, cột 0 bằng 0 nên công thức vẫn đúng.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Dựng bảng <M>{'O(nm)'}</M>, mỗi truy vấn <M>{'O(1)'}</M>: tổng <M>{'O(nm + q)'}</M> ≈ <M>{'3{,}5 \\cdot 10^5'}</M>. Bộ nhớ <M>{'O(nm)'}</M>. Một chiều: dựng{' '}
            <M>{'O(n)'}</M>, truy vấn <M>{'O(1)'}</M>.
          </p>
          <ul>
            <li>C++: tổng tới 2,5·10^14 nên P dùng long long.</li>
            <li>Python: giữ tham chiếu tới hàng đang tính và hàng trên (row, up) để bớt phép tra chỉ số hai lần (xem số đo).</li>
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
            Python có sẵn itertools.accumulate cho mảng cộng dồn một chiều: <code>S = [0, *accumulate(a)]</code>. Đếm số phần tử thỏa điều kiện trong đoạn cũng dùng được mảng cộng dồn: cộng dồn
            mảng 0/1 đánh dấu.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Không có hàng 0, cột 0"
          why={<p>Truy vấn có r1 = 1 phải đọc P[0][…]. Đánh số từ 0 mà không thêm hàng đệm thì đọc P[−1][…], ra ngoài mảng.</p>}
          wrong={'vector<vector<long long>> P(n, vector<long long>(m));'}
          right={'vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));'}
        />
        <Mistake
          title="2. Quên trừ phần chồng khi dựng"
          why={<p>Hình (1,1)–(i−1,j−1) bị cộng hai lần, P lớn dần sai.</p>}
          wrong={'P[i][j] = a + P[i - 1][j] + P[i][j - 1];'}
          right={'P[i][j] = a + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];'}
        />
        <Mistake
          title="3. Một chiều dùng S[r] − S[l]"
          why={<p>S[l] đã chứa a[l], trừ đi thì mất phần tử đầu đoạn.</p>}
          wrong={'long long s = S[r] - S[l];'}
          right={'long long s = S[r] - S[l - 1];'}
        />
        <Mistake
          title="4. Dùng int cho bảng"
          why={<p>Tổng tới 2,5·10^14, tràn int. Sai lặng lẽ, không báo lỗi.</p>}
          wrong={'vector<vector<int>> P(n + 1, vector<int>(m + 1, 0));'}
          right={'vector<vector<long long>> P(n + 1, vector<long long>(m + 1, 0));'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Nhiều truy vấn tổng đoạn, tổng hình chữ nhật trên dữ liệu không đổi.</li>
            <li>Đếm số đoạn con có tổng bằng k: S[r] − S[l − 1] = k, đếm bằng bảng băm (bài B13).</li>
            <li>Bài cần thử mọi đoạn con [l, r] và tính tổng: mảng cộng dồn biến O(n³) thành O(n²).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đoạn con tổng lớn nhất có độ dài k',
              level: 'dễ',
              statement: <p>Cho dãy n ≤ 10^6 số và k. Tìm tổng lớn nhất của một đoạn liên tiếp dài đúng k.</p>,
              hints: [<>Tổng đoạn [i − k + 1, i] = S[i] − S[i − k].</>],
              solution: <p>Duyệt i từ k tới n, lấy max của S[i] − S[i − k]. O(n).</p>,
            },
            {
              title: 'Hình vuông lớn nhất toàn số 1',
              level: 'trung bình',
              statement: <p>Lưới 0/1 cỡ 1000 × 1000. Tìm hình vuông lớn nhất chỉ gồm số 1.</p>,
              hints: [<>Hình vuông cạnh k toàn 1 khi tổng của nó bằng k².</>, <>Cạnh lớn nhất có tính đơn điệu: tìm nhị phân k (bài B7).</>],
              solution: <p>Với mỗi k, kiểm tra mọi góc bằng mảng cộng dồn O(nm); tìm nhị phân k: O(nm log n). (Có cách QHĐ O(nm) ở nhóm E.)</p>,
            },
            {
              title: 'Đếm đoạn con có tổng bằng k',
              level: 'khó',
              statement: <p>Cho dãy n ≤ 2·10^5 số nguyên (có thể âm) và k. Đếm số đoạn liên tiếp có tổng đúng bằng k.</p>,
              hints: [<>Đoạn [l, r] có tổng k khi S[l − 1] = S[r] − k.</>, <>Duyệt r, đếm số chỉ số trước đó có S bằng S[r] − k.</>],
              solution: <p>Dùng map (hoặc unordered_map) đếm số lần xuất hiện của mỗi giá trị S đã gặp, bắt đầu với S[0] = 0. O(n log n).</p>,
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
