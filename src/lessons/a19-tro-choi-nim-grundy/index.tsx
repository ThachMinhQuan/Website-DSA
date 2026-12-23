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
        <Problem name="Bốc sỏi" file={meta.problemFile}>
          <p>
            An và Bình chơi trên nhiều đống sỏi, An đi trước, hai người đi luân phiên. Mỗi lượt, người chơi chọn một đống và bốc đúng <M>{'s'}</M> viên, với <M>{'s'}</M> thuộc tập{' '}
            <M>{'S'}</M> cho trước và không lớn hơn số viên của đống. Nếu <M>{'S'}</M> rỗng (<M>{'k = 0'}</M>) thì đó là trò <b>Nim</b>: bốc bao nhiêu viên cũng được, ít nhất 1. Ai đến lượt mà
            không đi được thì thua.
          </p>
          <p>
            Hai người đều chơi tối ưu. Với mỗi ván, in <code>AN g</code> nếu An thắng, hoặc <code>BINH 0</code> nếu Bình thắng, trong đó <M>{'g'}</M> là giá trị Grundy của cả ván (định nghĩa
            ở phần ý tưởng).
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'k'}</M> rồi <M>{'k'}</M> số khác nhau của <M>{'S'}</M>; dòng 2 là số ván <M>{'T'}</M>; mỗi ván một dòng gồm <M>{'m'}</M> rồi{' '}
            <M>{'m'}</M> số <M>{'a_i'}</M> là số viên các đống.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'T'}</M> dòng.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'0 \\le k \\le 10'}</M>; <M>{'1 \\le s \\le 100'}</M>; <M>{'T \\le 10^4'}</M>; tổng các <M>{'m'}</M> không quá <M>{'2 \\cdot 10^5'}</M>;{' '}
            <M>{'0 \\le a_i \\le 10^5'}</M> khi <M>{'k > 0'}</M> và <M>{'a_i \\le 10^9'}</M> khi <M>{'k = 0'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thử mọi cách chơi là duyệt cây trò chơi: số trạng thái là tích các <M>{'a_i'}</M>, quá lớn. Ta cần một con số tóm tắt mỗi đống sao cho ghép các đống lại chỉ cần một phép tính.
          </p>
          <p>
            <b>Thế thắng, thế thua.</b> Một trạng thái là <b>thua</b> (cho người phải đi) nếu mọi nước đi đều dẫn tới thế thắng; là <b>thắng</b> nếu có ít nhất một nước đi tới thế thua. Trạng thái
            không đi được là thế thua. Tính được từ nhỏ lên lớn vì mỗi nước đi làm số sỏi giảm.
          </p>
          <p>
            <b>Giá trị Grundy.</b> Mạnh hơn thắng/thua, gán cho mỗi trạng thái một số:
          </p>
          <MB>{'g(x) = \\operatorname{mex}\\{\\, g(y) : \\text{từ } x \\text{ đi được tới } y \\,\\}'}</MB>
          <p>
            với <M>{'\\operatorname{mex}'}</M> là số tự nhiên nhỏ nhất không có trong tập (<M>{'\\operatorname{mex}\\{0, 1, 3\\} = 2'}</M>, <M>{'\\operatorname{mex}\\{\\} = 0'}</M>). Thế thua
            đúng là các trạng thái có <M>{'g = 0'}</M>.
          </p>
          <p>
            <b>Nim (định lý Bouton).</b> Với Nim, người đi trước thắng khi và chỉ khi <M>{'a_1 \\oplus a_2 \\oplus \\dots \\oplus a_m \\ne 0'}</M> (<M>{'\\oplus'}</M> là XOR, bài A12).
          </p>
          <p>
            <b>Định lý Sprague-Grundy.</b> Một trò chơi có Grundy <M>{'g'}</M> chơi giống hệt một đống Nim <M>{'g'}</M> viên. Vì vậy ván gồm nhiều trò chơi độc lập (mỗi lượt chọn một trò để đi)
            có Grundy bằng XOR các Grundy thành phần:
          </p>
          <MB>{'G = g(a_1) \\oplus g(a_2) \\oplus \\dots \\oplus g(a_m), \\qquad \\text{An thắng} \\iff G \\ne 0'}</MB>
          <p>
            Bài toán còn lại chỉ là tính bảng <M>{'g(0), g(1), \\dots, g(\\max a)'}</M> cho một đống, với <M>{'g(x) = \\operatorname{mex}\\{ g(x - s) : s \\in S,\\ s \\le x \\}'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Khi có tập S, mô phỏng điền bảng Grundy từng ô: ô đang tính, các ô đi tới được và phép mex. Sau đó XOR Grundy của các đống theo từng cột bit, kết luận ai thắng và chỉ ra một nước thắng.
          Nhập k = 0 để chơi Nim thường.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">S = {'{1, 3, 4}'}, ba đống 2, 5, 7 (sinh từ mô phỏng). Bảng Grundy:</p>
        <HandTrace def={sim} input={'3 1 3 4\n2 5 7'} anchors={['g-gan']} cols={['x', 'đi tới', 'Grundy đi tới', 'mex']} caption="g[x] = mex của Grundy các trạng thái đi tới" />
        <p className="prose-ctq">Rồi XOR Grundy của ba đống:</p>
        <HandTrace def={sim} input={'3 1 3 4\n2 5 7'} anchors={['xor']} cols={['đống', 'Grundy đống', 'X']} caption="XOR dồn" />
        <p className="prose-ctq">
          G = 0 xor 3 xor 0 = 3 ≠ 0: An thắng. Nước thắng là đưa G về 0: đổi đống 5 viên (g = 3) thành một trạng thái có g = 0, ví dụ bốc 3 viên còn 2 (g[2] = 0).
        </p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>g = 0 đúng là thế thua.</b> Quy nạp theo số sỏi. Nếu <M>{'g(x) = 0'}</M> thì không có nước nào tới trạng thái có <M>{'g = 0'}</M> (vì 0 không thuộc tập lấy mex), nghĩa là mọi
            nước đều tới thế thắng: x thua. Nếu <M>{'g(x) > 0'}</M> thì 0 thuộc tập, có nước tới thế thua: x thắng.
          </p>
          <p>
            <b>Định lý Bouton.</b> Gọi <M>{'X'}</M> là XOR các đống.
          </p>
          <ul>
            <li>
              Từ <M>{'X = 0'}</M>, mọi nước làm <M>{'X \\ne 0'}</M>: đổi một đống <M>{'a'}</M> thành <M>{'a\' \\ne a'}</M> thì <M>{'X\' = X \\oplus a \\oplus a\' \\ne 0'}</M>.
            </li>
            <li>
              Từ <M>{'X \\ne 0'}</M>, có nước về <M>{'X = 0'}</M>: lấy bit cao nhất của <M>{'X'}</M>, chọn đống <M>{'a'}</M> có bit đó bằng 1. Khi đó <M>{'a \\oplus X < a'}</M> (bit cao nhất
              đổi từ 1 sang 0, các bit cao hơn giữ nguyên), nên bốc để còn <M>{'a \\oplus X'}</M> viên.
            </li>
          </ul>
          <p>Trạng thái cuối (mọi đống bằng 0) có X = 0. Người ở X ≠ 0 luôn giữ được đối thủ ở X = 0, nên cuối cùng đối thủ là người không đi được.</p>
          <p>
            <b>Sprague-Grundy.</b> Trạng thái có Grundy <M>{'g'}</M> đi được tới mọi giá trị <M>{'0, 1, \\dots, g - 1'}</M> (định nghĩa mex), giống đống Nim <M>{'g'}</M> viên bốc xuống ít
            hơn. Nó có thể đi tới giá trị lớn hơn <M>{'g'}</M>, nhưng khi đó đối thủ luôn đưa được về đúng <M>{'g'}</M>, nên các nước đó không giúp ích. Lập luận Bouton áp dụng nguyên vẹn khi
            thay mỗi đống bằng giá trị Grundy của nó.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Bảng Grundy: mỗi ô xét <M>{'k'}</M> nước đi và một vòng mex không quá <M>{'k + 1'}</M> lần, tổng <M>{'O(A \\cdot k)'}</M> với <M>{'A = \\max a_i \\le 10^5'}</M>, tức khoảng{' '}
            <M>{'10^6'}</M> phép tính. Mỗi ván XOR <M>{'m'}</M> số: tổng <M>{'O(\\sum m)'}</M>. Bộ nhớ <M>{'O(A)'}</M>.
          </p>
          <ul>
            <li>C++: dùng mảng seen đánh dấu theo x để khỏi xóa lại ở mỗi ô.</li>
            <li>Python: tập hợp nhỏ cho mỗi ô vẫn đủ nhanh với 10^5 ô.</li>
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
          maxHeight="36rem"
        />
        <Callout>
          <p>
            Bảng Grundy của trò bốc sỏi với tập S hữu hạn luôn tuần hoàn từ một chỗ nào đó. Khi <M>{'a_i'}</M> tới <M>{'10^{18}'}</M>, in vài trăm giá trị đầu để tìm chu kỳ rồi tra theo{' '}
            <M>{'a \\bmod'}</M> chu kỳ (kiểm tra chu kỳ bằng máy trước khi dùng).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cộng các Grundy thay vì XOR"
          why={<p>Hai đống Nim 1 và 1: tổng là 2 ≠ 0 nhưng thật ra người đi trước thua (đối thủ chỉ cần bắt chước). XOR cho 1 xor 1 = 0, đúng.</p>}
          wrong={'long long X = 0;\nfor (long long a : heaps) X += grundy[a];'}
          right={'long long X = 0;\nfor (long long a : heaps) X ^= grundy[a];'}
        />
        <Mistake
          title="2. Tính mex bằng max + 1"
          why={<p>Với tập {'{0, 2}'}, max + 1 = 3 nhưng mex = 1. Phải tìm số nhỏ nhất bị thiếu.</p>}
          wrong={'int m = 0;\nfor (int s : S) if (s <= x) m = max(m, grundy[x - s] + 1);'}
          right={'for (int s : S) if (s <= x) seen[grundy[x - s]] = x;\nint m = 0;\nwhile (seen[m] == x) m++;'}
        />
        <Mistake
          title="3. Dùng mảng đánh dấu mà không xóa"
          why={<p>Nếu seen chỉ là true/false thì dấu của ô x − 1 vẫn còn khi tính ô x, mex bị đẩy lên sai. Hoặc xóa lại mỗi lần, hoặc đánh dấu bằng chính x như code mẫu.</p>}
          wrong={'vector<bool> seen(k + 2, false);\nfor (long long x = 0; x <= maxA; x++) {\n    for (int s : S) if (s <= x) seen[grundy[x - s]] = true;\n    ...'}
          right={'vector<long long> seen(k + 2, -1);\nfor (long long x = 0; x <= maxA; x++) {\n    for (int s : S) if (s <= x) seen[grundy[x - s]] = x;\n    ...'}
        />
        <Mistake
          title="4. Áp công thức XOR cho luật người đi cuối thua"
          why={
            <p>
              Luật ngược (misère: ai lấy viên cuối thì thua) không còn tính được bằng Grundy trực tiếp. Với Nim misère: nếu mọi đống đều ≤ 1 thì người đi trước thắng khi số đống khác 0 là chẵn; còn
              lại vẫn dùng XOR.
            </p>
          }
          wrong={'bool firstWins = (X != 0);  // sai khi luật là misère'}
          right={'bool allSmall = all_of(a.begin(), a.end(), [](long long v) { return v <= 1; });\nbool firstWins = allSmall ? (count(a.begin(), a.end(), 1) % 2 == 0) : (X != 0);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Hai người chơi luân phiên, thông tin đầy đủ, không may rủi, ai không đi được thì thua: trò chơi tổ hợp.</li>
            <li>Ván gồm nhiều phần độc lập, mỗi lượt chỉ tác động một phần (nhiều đống, nhiều quân cờ không cản nhau): Sprague-Grundy, XOR.</li>
            <li>Số trạng thái của một phần nhỏ (tới 10^5 đến 10^6): tính bảng Grundy bằng mex. Nếu lớn, in bảng tìm quy luật hoặc chu kỳ.</li>
            <li>Một phần có thể tách thành nhiều phần (chia đống): Grundy của nước đi đó là XOR Grundy các phần mới.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Một đống, bốc 1 đến L viên',
              level: 'dễ',
              statement: <p>Một đống n ≤ 10^18 viên, mỗi lượt bốc từ 1 đến L viên. Ai bốc viên cuối cùng thì thắng. Người đi trước thắng hay thua?</p>,
              hints: [<>Tính bảng Grundy cho L = 3 bằng mô phỏng và tìm quy luật.</>],
              solution: <p>g(n) = n mod (L + 1). Người đi trước thắng khi n không chia hết cho L + 1: bốc n mod (L + 1) viên để đối thủ ở bội của L + 1.</p>,
            },
            {
              title: 'Chia đống',
              level: 'trung bình',
              statement: <p>Có m đống, mỗi đống ≤ 1000 viên. Mỗi lượt chọn một đống và chia thành hai đống khác rỗng có số viên khác nhau. Ai không chia được thì thua.</p>,
              hints: [<>Nước đi tạo ra hai đống độc lập: Grundy của trạng thái sau là g(i) xor g(a − i).</>],
              solution: <p>g(a) = mex{'{'} g(i) xor g(a − i) : 1 ≤ i &lt; a − i {'}'}, tính O(A²) = 10^6. Đáp án là XOR các g(a_j).</p>,
            },
            {
              title: 'Nim misère',
              level: 'khó',
              statement: <p>Nim thường nhưng ai bốc viên cuối cùng thì thua. Cho các đống, ai thắng?</p>,
              hints: [<>Xét riêng trường hợp mọi đống đều có 0 hoặc 1 viên.</>, <>Nếu còn đống ≥ 2, người đang thắng theo XOR có thể chơi như Nim thường cho tới lúc chỉ còn một đống ≥ 2.</>],
              solution: <p>Nếu mọi đống ≤ 1: người đi trước thắng khi số đống 1 là chẵn. Ngược lại: thắng khi XOR ≠ 0, giống Nim thường.</p>,
            },
            {
              title: 'Nim bậc thang',
              level: 'khó',
              statement: <p>Có các bậc 0, 1, …, n, bậc i có c_i đồng xu. Mỗi lượt chọn bậc i ≥ 1 và chuyển ít nhất một đồng xu từ bậc i xuống bậc i − 1. Ai không đi được thì thua.</p>,
              hints: [<>Xu ở bậc chẵn không quan trọng: nếu đối thủ đẩy xu từ bậc chẵn xuống bậc lẻ, ta đẩy đúng số xu đó tiếp xuống bậc chẵn.</>],
              solution: <p>Ván tương đương Nim trên các bậc lẻ: người đi trước thắng khi c_1 xor c_3 xor c_5 xor … ≠ 0.</p>,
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
