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
        <Problem name="Giao lộ" file={meta.problemFile}>
          <p>Bản đồ quy hoạch có nhiều cặp đoạn đường thẳng. Với mỗi cặp đoạn AB, CD hãy phân loại:</p>
          <ul>
            <li>
              <code>KHONG</code>: không có điểm chung;
            </li>
            <li>
              <code>CAT</code>: cắt nhau tại một điểm nằm trong (không phải đầu mút) của cả hai đoạn;
            </li>
            <li>
              <code>CHAM</code>: có đúng một điểm chung và điểm đó là đầu mút của ít nhất một đoạn;
            </li>
            <li>
              <code>CHONG</code>: phần chung là một đoạn có độ dài dương.
            </li>
          </ul>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là q; q dòng sau, mỗi dòng tám số xA yA xB yB xC yC xD yD. <b>Kết quả ra:</b> q dòng, mỗi dòng một loại.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 10<sup>5</sup>; |toạ độ| ≤ 10<sup>9</sup>; A ≠ B, C ≠ D.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Không cần tìm giao điểm (sẽ phải chia, ra phân số). Chỉ cần bốn phép xét hướng ccw từ K2:</p>
          <ul>
            <li>
              <b>Cắt hẳn:</b> A, B ở hai phía đường CD (ccw khác dấu, khác 0) <i>và</i> C, D ở hai phía đường AB.
            </li>
            <li>
              <b>Thẳng hàng:</b> A, B đều nằm trên đường CD. Sắp xếp đầu mút mỗi đoạn theo (x, y), lấy lo = đầu lớn hơn của hai đầu nhỏ, hi = đầu nhỏ hơn của hai đầu lớn. lo &lt; hi chồng, lo = hi chạm, lo &gt; hi rời.
            </li>
            <li>
              <b>Chạm đầu mút:</b> còn lại, hai đoạn chung điểm chỉ khi có một đầu mút nằm trên đoạn kia: ccw = 0 và nằm trong hình chữ nhật bao của đoạn kia.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['ccw', 'in']} cols={['cặp', 'A,B / CD', 'C,D / AB', 'kết quả']} caption="Ví dụ 1: mỗi cặp hai dòng, dấu ccw rồi kết quả" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Cắt hẳn:</b> A, B khác phía đường CD nghĩa là đoạn AB cắt <i>đường</i> CD tại một điểm X nằm giữa A và B (không trùng A, B vì ccw khác 0). Tương tự đoạn CD cắt đường AB tại Y giữa C và D. Hai đường khác nhau chỉ
            cắt nhau tại một điểm nên X = Y nằm trong cả hai đoạn. Ngược lại, nếu cắt nhau tại điểm trong của cả hai thì hai đường không trùng, A, B phải ở hai phía, C, D cũng vậy.
          </p>
          <p>
            <b>Thẳng hàng:</b> trên một đường thẳng không song song trục tung, thứ tự theo x là thứ tự trên đường; nếu song song trục tung thì x bằng nhau và thứ tự theo y. So sánh (x, y) từ điển gộp cả hai trường hợp. Giao của hai
            khoảng [A, B], [C, D] là [max đầu trái, min đầu phải].
          </p>
          <p>
            <b>Chạm:</b> không cắt hẳn và không cùng đường thì hai đường cắt nhau tại tối đa một điểm. Điểm đó thuộc cả hai đoạn mà không là điểm trong của cả hai, nên phải là đầu mút của một đoạn: kiểm tra đủ bốn đầu mút là đủ.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi cặp: bốn ccw và vài phép so sánh, O(1). Tổng O(q).</p>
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
            Nếu đề chỉ hỏi "có điểm chung không", gộp CAT, CHAM, CHONG thành YES. Nếu đề cần toạ độ giao điểm, chỉ tính sau khi đã biết là CAT, và giữ dạng phân số hoặc dùng long double ở bước cuối.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Nhân hai tích có hướng"
          why={<p>Mỗi tích tới 8·10<sup>18</sup>; nhân hai tích là 6,4·10<sup>37</sup>, tràn kể cả __int128 có dấu nếu không cẩn thận. Lấy dấu trước.</p>}
          wrong={'if (cross(C, D, A) * cross(C, D, B) < 0) ...'}
          right={'if (ccw(C, D, A) * ccw(C, D, B) < 0) ...  // ccw trả về −1, 0, 1'}
        />
        <Mistake
          title="2. Quên ca thẳng hàng"
          why={<p>Bốn ccw bằng 0 thì điều kiện "khác dấu" sai, và nhiều bài in luôn KHONG. Nhưng hai đoạn thẳng hàng vẫn có thể chồng lên nhau.</p>}
          wrong={'if (d1 * d2 < 0 && d3 * d4 < 0) return "CAT";\nreturn "KHONG";'}
          right={'if (d1 == 0 && d2 == 0) { /* xét giao hai khoảng */ }'}
        />
        <Mistake
          title="3. Chỉ xét một chiều"
          why={<p>A, B khác phía đường CD chỉ nói đoạn AB cắt đường CD. Giao điểm có thể nằm ngoài đoạn CD.</p>}
          wrong={'if (d1 * d2 < 0) return "CAT";'}
          right={'if (d1 * d2 < 0 && d3 * d4 < 0) return "CAT";'}
        />
        <Mistake
          title="4. Kiểm tra nằm trên đoạn mà quên ccw = 0"
          why={<p>Nằm trong hình chữ nhật bao chưa đủ, điểm phải thẳng hàng với đoạn. Ví dụ (1, 0) nằm trong hình chữ nhật bao của đoạn (0, 0)–(2, 2) nhưng không thuộc đoạn.</p>}
          wrong={'if (onSeg(A, C, D)) return "CHAM";'}
          right={'if (d1 == 0 && onSeg(A, C, D)) return "CHAM";'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề có đường đi, tường, dây cáp, tia sáng chắn nhau: kiểm tra cắt nhau của các đoạn.</li>
            <li>Kiểm tra đa giác đơn (không tự cắt), đường gấp khúc không tự cắt.</li>
            <li>Bước con của điểm trong đa giác (K6) và của đường quét tìm cặp đoạn cắt nhau.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đường gấp khúc tự cắt',
              level: 'trung bình',
              statement: <p>Cho đường gấp khúc n ≤ 2000 đỉnh. Kiểm tra hai cạnh không kề nhau nào có điểm chung không.</p>,
              hints: [<>Duyệt mọi cặp cạnh không kề nhau, dùng hàm phân loại ở trên.</>],
              solution: <p>O(n²) cặp, mỗi cặp O(1). Hai cạnh kề chỉ được chung đúng đỉnh nối, không chồng nhau.</p>,
            },
            {
              title: 'Tia sáng',
              level: 'trung bình',
              statement: <p>Một tia sáng xuất phát từ S theo hướng v. Cho n bức tường là các đoạn thẳng. Tia chạm bao nhiêu bức tường?</p>,
              hints: [<>Thay tia bằng đoạn từ S tới S + v·K với K đủ lớn, hoặc xét điều kiện cắt có tham số t ≥ 0.</>],
              solution: <p>Với toạ độ ≤ 10<sup>4</sup>, kéo dài tới S + v·10<sup>5</sup> rồi dùng phân loại đoạn. O(n).</p>,
            },
            {
              title: 'Giao điểm hữu tỉ',
              level: 'khó',
              statement: <p>Với các cặp CAT, in toạ độ giao điểm dưới dạng phân số tối giản.</p>,
              hints: [<>t = (C − A)×(D − C) / ((B − A)×(D − C)); X = A + t(B − A).</>],
              solution: <p>Tử và mẫu của mỗi toạ độ là số nguyên (cần __int128 với toạ độ 10<sup>9</sup>); chia UCLN và đưa dấu lên tử.</p>,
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
