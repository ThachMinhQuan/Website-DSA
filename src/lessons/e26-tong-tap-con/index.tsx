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
        <Problem name="Cặp rời nhau" file={meta.problemFile}>
          <p>
            Cho n số nguyên 0 ≤ a<sub>i</sub> &lt; 2<sup>B</sup>. Đếm số cặp chỉ số i &lt; j mà a<sub>i</sub> AND a<sub>j</sub> = 0 (hai số không có bit 1 nào chung).
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>, 1 ≤ B ≤ 18.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Xem mỗi số là một tập bit. a<sub>j</sub> rời a<sub>i</sub> khi và chỉ khi a<sub>j</sub> là <b>tập con</b> của phần bù ~a<sub>i</sub>. Nếu biết với mọi mask
          </p>
          <p>
            <M>{'F[\\text{mask}] = \\#\\{\\, j : a_j \\subseteq \\text{mask} \\,\\}'}</M>
          </p>
          <p>
            thì đáp án chỉ là tổng F[~a<sub>i</sub>] (rồi chỉnh lại các cặp trùng). Tính F trực tiếp phải duyệt mọi tập con của mọi mask: 3<sup>B</sup>. <b>SOS</b> làm trong B·2<sup>B</sup>: lan giá trị
            theo từng bit, mỗi bước chỉ đi dọc các cạnh của một chiều trên khối lập phương B chiều.
          </p>
          <p>
            <M>{'\\text{bước } b: \\quad F[\\text{mask}] \\mathrel{+}= F[\\text{mask} \\oplus 2^b] \\quad \\text{nếu bit } b \\text{ của mask bật}'}</M>
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'5 3\n1 2 4 3 6'} anchors={['ghep']} cols={['mask', 'F[mask]', 'total']} caption="Ví dụ 1: mask là phần bù của a_i, F đã lan xong" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> sau bước bit b, F[mask] = tổng cnt[s] trên các s ⊆ mask mà s chỉ khác mask ở các bit 0..b. Ban đầu (chưa bước nào) chỉ có s = mask. Ở bước b, các s khác mask ở bit b
            (có bit b tắt) nằm sẵn trong F[mask ⊕ 2<sup>b</sup>] của bước trước, các s giống mask ở bit b nằm sẵn trong F[mask]: cộng lại là đủ, không trùng.
          </p>
          <p>Sau bước B − 1: mọi tập con. Đây cũng chính là QHĐ B chiều trên bảng {'{0, 1}'}<sup>B</sup>, lấy tổng tiền tố lần lượt theo từng chiều.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            O(B·2<sup>B</sup>) cho SOS ≈ 4,7·10<sup>6</sup>, O(n) cho đếm và ghép. Bộ nhớ O(2<sup>B</sup>). Duyệt mọi cặp O(n²) = 4·10<sup>10</sup>.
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
            Bản Python dùng phép gán lát cắt: với bit b, các mask có bit b bật tạo thành các khối dài 2<sup>b</sup> nằm ngay sau khối tắt bit b tương ứng, nên cộng cả khối một lúc. Cùng một phép tính
            như vòng lặp C++, chỉ nhanh hơn trong Python.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đảo thứ tự hai vòng lặp"
          why={<p>Duyệt mask ngoài, bit trong: một tập con được cộng theo nhiều đường, kết quả bị đếm trùng.</p>}
          wrong={'for (int mask = 0; mask <= full; mask++)\n    for (int b = 0; b < B; b++)\n        if (mask >> b & 1) F[mask] += F[mask ^ (1 << b)];'}
          right={'for (int b = 0; b < B; b++)\n    for (int mask = 0; mask <= full; mask++)\n        if (mask >> b & 1) F[mask] += F[mask ^ (1 << b)];'}
        />
        <Mistake
          title="2. Quên cặp i = j"
          why={<p>a<sub>i</sub> = 0 là tập con của phần bù của chính nó, nên tự ghép với mình.</p>}
          wrong={'cout << total / 2;'}
          right={'cout << (total - zero) / 2;  // zero = số phần tử bằng 0'}
        />
        <Mistake
          title="3. Phần bù bằng ~x"
          why={<p>~x bật cả các bit cao hơn B − 1, thành số âm, vượt ra ngoài mảng.</p>}
          wrong={'total += F[~x];'}
          right={'total += F[full ^ x];  // full = 2^B - 1'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Giá trị nhỏ (≤ 2²⁰), điều kiện dạng AND = 0, OR = x, "là tập con của", "chứa mọi bit của".</li>
            <li>Cần, với mọi mask, tổng/đếm/max trên mọi tập con (hoặc tập cha).</li>
            <li>3<sup>B</sup> quá chậm, B·2<sup>B</sup> vừa đủ.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'OR bằng đúng x',
              level: 'khó',
              statement: <p>Đếm số tập con khác rỗng của dãy có OR bằng đúng x, với mọi x.</p>,
              hints: [<>Số tập con có OR là tập con của mask: 2<sup>F[mask]</sup> − 1. Sau đó bỏ phần "tập con thực sự" bằng bao hàm loại trừ.</>],
              solution: <p>G[mask] = 2^F[mask] − 1, rồi SOS ngược (trừ thay vì cộng, gọi là biến đổi Möbius) cho ra số tập có OR đúng bằng mask.</p>,
            },
            {
              title: 'Có cặp nào không',
              level: 'trung bình',
              statement: <p>Với mỗi i, in một j ≠ i bất kỳ có a<sub>i</sub> AND a<sub>j</sub> = 0, hoặc −1.</p>,
              hints: [<>Thay tổng bằng "một phần tử bất kỳ" (lưu chỉ số).</>],
              solution: <p>SOS với phép gộp "lấy chỉ số nào đó khác −1". Cẩn thận i tự ghép khi a<sub>i</sub> = 0: lưu hai chỉ số.</p>,
            },
            {
              title: 'Tổng trên tập cha',
              level: 'trung bình',
              statement: <p>Với mọi mask, đếm số phần tử chứa mọi bit của mask.</p>,
              hints: [<>Lan ngược chiều cạnh.</>],
              solution: <p>if (!(mask &gt;&gt; b &amp; 1)) F[mask] += F[mask | 1 &lt;&lt; b].</p>,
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
