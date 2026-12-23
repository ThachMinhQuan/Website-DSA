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
        <Problem name="Đổi tiền" file={meta.problemFile}>
          <p>
            Có k loại đồng xu, mỗi loại dùng bao nhiêu đồng cũng được. Cần đổi đúng S đồng. In hai dòng:
          </p>
          <ul>
            <li>Dòng 1: số đồng mà cách <b>tham lam</b> dùng (luôn lấy đồng lớn nhất còn vừa), hoặc −1 nếu tham lam còn dư mà bế tắc.</li>
            <li>Dòng 2: số đồng <b>ít nhất</b> thật sự, hoặc −1 nếu không thể đổi.</li>
          </ul>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le k \\le 100'}</M>, <M>{'0 \\le S \\le 10^4'}</M>, mỗi mệnh giá <M>{'1 \\le c \\le 10^4'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Khi trả tiền thối, người bán thường lấy tờ lớn nhất còn vừa, rồi tới tờ nhỏ hơn. Với tiền 1, 2, 5, 10 cách này luôn ít tờ nhất. Nhưng đó là tính chất của <b>hệ tiền</b>, không phải
            của mọi bài toán: với mệnh giá 1, 3, 4 và S = 6, tham lam lấy 4 + 1 + 1 (3 đồng) trong khi 3 + 3 chỉ cần 2 đồng.
          </p>
          <p>
            Cách luôn đúng là <b>quy hoạch động</b> trên số tiền: gọi dp[v] là số đồng ít nhất để đổi đúng v. Đồng cuối cùng trong cách đổi v là một đồng c nào đó; trước nó là cách đổi v − c,
            và cách đó cũng phải tối ưu. Nên
          </p>
          <p className="text-center">
            <M>{'dp[0] = 0,\\quad dp[v] = \\min_{c \\le v}\\bigl(dp[v - c] + 1\\bigr)'}</M>
          </p>
          <p>Bài này cài cả hai và in cạnh nhau để các em thấy tận mắt lúc nào tham lam sai. Nhóm E sẽ học quy hoạch động kỹ hơn (E9 đếm số cách đổi).</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Pha 1 chạy tham lam trên hàng mệnh giá. Pha 2 điền bảng dp, ô v nằm ở hàng (số đầu dòng) cộng cột: ô ▸ là v đang tính, ô ? là các dp[v − c] được
          thử, ô ★ cho giá trị nhỏ nhất. Ở bước cuối, ô ★ là đường truy vết tối ưu, ô × là những số tiền mà tham lam làm sai.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['tham-lam', 'qhd']} cols={['còn lại', 'tham lam', 'v', 'dp[v]']} caption="Ví dụ 1: mệnh giá 1, 3, 4; S = 6" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Quy hoạch động đúng</b> vì mọi cách đổi v (v &gt; 0) đều có một đồng cuối c. Bỏ nó đi được một cách đổi v − c; cách đổi v ít đồng nhất thì phần còn lại cũng phải ít đồng nhất
            (nếu không, thay bằng cách tốt hơn sẽ được cách đổi v tốt hơn). Thử mọi c là đã xét mọi khả năng.
          </p>
          <p>
            <b>Tham lam không có lập luận như vậy.</b> Lấy đồng lớn nhất là một quyết định không quay lại; nó đúng với hệ tiền "chính tắc" như 1, 2, 5, 10, 20, 50 (mỗi mệnh giá đủ lớn so với các
            mệnh giá nhỏ hơn), nhưng một phản ví dụ là đủ để bác bỏ nó cho hệ tiền bất kỳ. Cách tìm phản ví dụ chắc chắn: chạy cả hai thuật toán cho mọi v nhỏ và so sánh, đúng như bước cuối của
            mô phỏng.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Tham lam: sắp xếp O(k log k), sau đó O(k). Quy hoạch động: S giá trị, mỗi giá trị thử k đồng, tổng O(k·S) = 10^6 phép tính, bộ nhớ O(S). Lưu ý O(k·S) phụ thuộc vào <b>giá trị</b> S,
            không phải độ dài dữ liệu vào: S = 10^9 thì không làm được.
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
            INF đặt là INT_MAX / 2 để dp[v − c] + 1 không tràn. Nếu đặt INF = INT_MAX thì INT_MAX + 1 thành số âm và "thắng" mọi phép so sánh min.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Tin tham lam vì đã đúng với ví dụ"
          why={<p>Ví dụ trong đề thường dùng hệ tiền đẹp. Đề không cam kết hệ tiền chính tắc thì phải quy hoạch động.</p>}
          wrong={'for (int c : coins) { cnt += S / c; S %= c; }\ncout << cnt;'}
          right={'for (int v = 1; v <= S; v++)\n    for (int c : coins)\n        if (c <= v) dp[v] = min(dp[v], dp[v - c] + 1);\ncout << dp[S];'}
        />
        <Mistake
          title="2. INF quá lớn gây tràn"
          why={<p>dp[v − c] = INT_MAX thì cộng 1 thành số âm, dp[v] bị gán số âm.</p>}
          wrong={'const int INF = INT_MAX;\n... dp[v - c] + 1 ...'}
          right={'const int INF = INT_MAX / 2;\n... dp[v - c] + 1 ...'}
        />
        <Mistake
          title="3. Quên trường hợp không đổi được"
          why={<p>dp[S] vẫn là INF thì phải in −1, không in số khổng lồ.</p>}
          wrong={'cout << dp[S];'}
          right={'cout << (dp[S] >= INF ? -1 : dp[S]);'}
        />
        <Mistake
          title="4. Tham lam quên sắp mệnh giá"
          why={<p>Mệnh giá nhập theo thứ tự bất kỳ. Không sắp giảm dần thì "tham lam" không còn lấy đồng lớn nhất trước.</p>}
          wrong={'for (int c : coins) { ... }  // theo thứ tự nhập'}
          right={'sort(coins.rbegin(), coins.rend());\nfor (int c : coins) { ... }'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Ít nhất bao nhiêu đồng/bước/viên" với các bước có kích thước tùy ý: nghĩ ngay đến quy hoạch động trên giá trị.</li>
            <li>Muốn dùng tham lam thì phải chứng minh được, hoặc ít nhất viết vét cạn so sánh trên nhiều test nhỏ.</li>
            <li>Giá trị S lớn (10^9) mà hệ tiền chính tắc: tham lam là lựa chọn duy nhất, và đề sẽ nói rõ hệ tiền.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'In cách đổi',
              level: 'dễ',
              statement: <p>In thêm các đồng trong một cách đổi tối ưu.</p>,
              hints: [<>Lưu from[v] là đồng cuối cùng cho giá trị tốt nhất.</>],
              solution: <p>Từ v = S, in from[v] rồi v −= from[v] cho tới khi v = 0 (như bước cuối mô phỏng).</p>,
            },
            {
              title: 'Phản ví dụ nhỏ nhất',
              level: 'trung bình',
              statement: <p>Cho hệ tiền (có đồng 1). Tìm số tiền nhỏ nhất mà tham lam dùng nhiều đồng hơn tối ưu, hoặc báo không có trong phạm vi ≤ 2·c_max.</p>,
              hints: [<>Chạy dp cho mọi v đến 2·c_max, so với tham lam từng v.</>],
              solution: <p>Đã biết: nếu có phản ví dụ thì có phản ví dụ nhỏ hơn tổng hai mệnh giá lớn nhất, nên chỉ cần thử tới đó. O(k·c_max).</p>,
            },
            {
              title: 'Số đồng có hạn',
              level: 'trung bình',
              statement: <p>Mỗi loại đồng chỉ có một đồng. Đổi đúng S với ít đồng nhất.</p>,
              hints: [<>Đây là cái túi 0/1 (E7): duyệt v giảm dần để mỗi đồng dùng một lần.</>],
              solution: <p>for c in coins: for v = S..c: dp[v] = min(dp[v], dp[v − c] + 1).</p>,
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
