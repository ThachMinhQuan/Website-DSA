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
        <Problem name="Số nguyên tố trong đoạn" file={meta.problemFile}>
          <p>
            Cho hai số <M>{'L \\le R'}</M>. Đếm số số nguyên tố trong đoạn <M>{'[L, R]'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> một dòng gồm <M>{'L, R'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> một số nguyên.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le L \\le R \\le 10^{12}'}</M>; <M>{'R - L \\le 10^6'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Hai cách đã biết đều không dùng được. Sàng Eratosthenes đến <M>{'R = 10^{12}'}</M> cần mảng <M>{'10^{12}'}</M> ô. Thử chia từng số trong đoạn (bài A3) tốn khoảng{' '}
            <M>{'10^6 \\cdot 5 \\cdot 10^5 = 5 \\cdot 10^{11}'}</M> phép chia.
          </p>
          <p>Ghép hai ý của sàng lại:</p>
          <ul>
            <li>
              Mọi hợp số <M>{'x \\le R'}</M> có ước nguyên tố <M>{'\\le \\sqrt R = 10^6'}</M>. Sàng thường đến <M>{'10^6'}</M> để có danh sách các số nguyên tố nhỏ đó.
            </li>
            <li>
              Với mỗi số nguyên tố nhỏ <M>{'p'}</M>, gạch các bội của <M>{'p'}</M> <b>chỉ trong đoạn</b> <M>{'[L, R]'}</M>. Bội đầu tiên <M>{'\\ge L'}</M> là{' '}
              <M>{'\\lceil L/p \\rceil \\cdot p'}</M>, rồi nhảy theo bước <M>{'p'}</M>.
            </li>
          </ul>
          <p>
            Đoạn chỉ có <M>{'R - L + 1 \\le 10^6 + 1'}</M> số, nên mảng đánh dấu nhỏ. Số <M>{'x'}</M> được lưu ở ô <M>{'x - L'}</M>: phép <b>dời chỉ số</b> này là điểm then chốt.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Hàng trên là danh sách số nguyên tố nhỏ, số đang xét được gạch chân. Mỗi ô của đoạn ghi số <M>{'x'}</M>, dưới ô là chỉ số <M>{'x - L'}</M>. Ô viền đậm là bội đầu tiên cần gạch.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Đoạn [100, 129], √129 ≈ 11,4, các số nguyên tố nhỏ là 2, 3, 5, 7, 11. Bảng sinh từ mô phỏng:</p>
        <HandTrace def={sim} input="100 129" anchors={['boi-dau']} cols={['p', 'start']} caption="Bội đầu tiên cần gạch của từng p" />
        <p className="prose-ctq">Sau khi gạch, còn lại 101, 103, 107, 109, 113, 127: sáu số nguyên tố.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Không gạch nhầm số nguyên tố.</b> Ta chỉ gạch <M>{'x = k \\cdot p'}</M> với <M>{'x \\ge p^2'}</M>, tức <M>{'k \\ge p \\ge 2'}</M>: <M>{'x'}</M> có ước{' '}
            <M>{'p'}</M> với <M>{'1 < p < x'}</M>, là hợp số.
          </p>
          <p>
            <b>Không sót hợp số.</b> Hợp số <M>{'x \\in [L, R]'}</M> có ước nguyên tố nhỏ nhất <M>{'p \\le \\sqrt x \\le \\sqrt R'}</M>, nên <M>{'p'}</M> có trong danh sách. Vì{' '}
            <M>{'x \\ge p^2'}</M> và <M>{'x \\ge L'}</M> là bội của <M>{'p'}</M>, ta có <M>{'x \\ge \\max(p^2, \\lceil L/p \\rceil p)'}</M>, nên <M>{'x'}</M> nằm trong dãy bị gạch.
          </p>
          <p>
            Số 1 không phải nguyên tố cũng không phải hợp số, không bị gạch: phải xử lý riêng. Công thức trần viết bằng số nguyên:
          </p>
          <MB>{'\\left\\lceil \\frac{L}{p} \\right\\rceil = \\left\\lfloor \\frac{L + p - 1}{p} \\right\\rfloor'}</MB>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Sàng đến <M>{'\\sqrt R'}</M>: <M>{'O(\\sqrt R \\log \\log R)'}</M>. Gạch trong đoạn: mỗi <M>{'p'}</M> tốn <M>{'(R - L)/p + 1'}</M> bước, tổng{' '}
            <M>{'O((R - L) \\log \\log R + \\pi(\\sqrt R))'}</M>. Với giới hạn của đề, cả hai phần đều cỡ vài triệu phép tính. Bộ nhớ <M>{'O(\\sqrt R + (R - L))'}</M>.
          </p>
          <ul>
            <li>C++: rất nhanh. Chú ý mọi biến chứa số trong đoạn phải là long long.</li>
            <li>Python: dùng gán lát cắt cho cả hai lần sàng, như bài A4; vòng lặp duy nhất viết tay là vòng qua các số nguyên tố nhỏ (78 498 lần).</li>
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
            Cần liệt kê các số nguyên tố trong đoạn thay vì đếm: duyệt <M>{'k'}</M> từ 0 đến <M>{'R - L'}</M>, in <M>{'L + k'}</M> nếu <code>seg[k] = 1</code>.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Gạch luôn chính p"
          why={<p>Khi L ≤ p ≤ R, bội đầu tiên ≥ L là p. Không lấy max với p² thì p bị gạch nhầm.</p>}
          wrong={'long long start = (L + p - 1) / p * p;'}
          right={'long long start = max(p * p, (L + p - 1) / p * p);'}
        />
        <Mistake
          title="2. Quên dời chỉ số"
          why={<p>seg chỉ có R − L + 1 ô. Viết seg[x] với x tới 10^12 là truy cập ngoài mảng.</p>}
          wrong={'for (long long x = start; x <= R; x += p) seg[x] = 0;'}
          right={'for (long long x = start; x <= R; x += p) seg[x - L] = 0;'}
        />
        <Mistake
          title="3. Không xử lý số 1"
          why={<p>Với L = 1, số 1 không bị số nguyên tố nào gạch, kết quả thừa 1.</p>}
          wrong={'int cnt = 0;\nfor (char c : seg) cnt += c;'}
          right={'if (L == 1) seg[0] = 0;\nint cnt = 0;\nfor (char c : seg) cnt += c;'}
        />
        <Mistake
          title="4. Tính √R bằng số thực rồi ép kiểu"
          why={<p>sqrt(10^12) có thể trả về 999999.99999 và ép thành 999999, bỏ sót số nguyên tố 10^6 nếu có. Phải chỉnh lại bằng số nguyên.</p>}
          wrong={'long long lim = (long long)sqrt(R);'}
          right={'long long lim = sqrtl((long double)R);\nwhile (lim * lim > R) lim--;\nwhile ((lim + 1) * (lim + 1) <= R) lim++;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>R rất lớn (10^9 đến 10^14) nhưng đoạn [L, R] ngắn (tới vài triệu số).</li>
            <li>Cần xử lý mọi số trong một đoạn lớn theo ước nguyên tố: cùng kỹ thuật, nhưng thay vì gạch thì chia x cho p để phân tích thừa số mọi số trong đoạn.</li>
            <li>Đoạn dài như R thì quay về sàng thường; R nhỏ thì không cần sàng đoạn.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Liệt kê số nguyên tố trong đoạn',
              level: 'dễ',
              statement: <p>Cho T ≤ 10 đoạn [L, R] với R ≤ 10^9, R − L ≤ 10^5. In các số nguyên tố trong từng đoạn.</p>,
              hints: [<>Sàng các số nguyên tố nhỏ một lần, dùng cho mọi đoạn.</>],
              solution: <p>Sàng đến √(10^9) ≈ 31 623 một lần. Mỗi đoạn sàng riêng như trong bài rồi in L + k với seg[k] = 1.</p>,
            },
            {
              title: 'Khoảng cách lớn nhất',
              level: 'trung bình',
              statement: <p>Trong đoạn [L, R] (R ≤ 10^12, R − L ≤ 10^6), tìm hai số nguyên tố liên tiếp có hiệu lớn nhất.</p>,
              hints: [<>Sau khi sàng, duyệt các ô còn lại theo thứ tự tăng và nhớ số nguyên tố trước đó.</>],
              solution: <p>Duyệt k tăng dần; mỗi khi seg[k] = 1 và đã có số nguyên tố trước đó thì cập nhật hiệu. Nếu đoạn có ít hơn hai số nguyên tố thì không có đáp án.</p>,
            },
            {
              title: 'Số ước nguyên tố của mọi số trong đoạn',
              level: 'khó',
              statement: <p>Với mỗi x ∈ [L, R] (R ≤ 10^12, R − L ≤ 10^5), đếm số ước nguyên tố khác nhau của x. In tổng các kết quả.</p>,
              hints: [
                <>Giữ thêm mảng rest[x − L] = x. Với mỗi p nhỏ, mỗi bội x của p: chia rest cho p hết mức và tăng đếm.</>,
                <>Sau khi xử lý mọi p ≤ √R, rest[x − L] &gt; 1 nghĩa là còn đúng một ước nguyên tố lớn hơn √R.</>,
              ],
              solution: (
                <p>
                  Với mỗi p ≤ √R, duyệt bội từ ⌈L/p⌉·p (lần này bắt đầu từ cả p, không phải p²), chia rest cho p đến hết, cnt++. Cuối cùng nếu rest &gt; 1 thì cnt++. Tổng khoảng (R −
                  L)·log log R lần duyệt cộng số lần chia.
                </p>
              ),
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
