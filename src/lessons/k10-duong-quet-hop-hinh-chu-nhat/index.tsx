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
        <Problem name="Phủ bạt" file={meta.problemFile}>
          <p>
            Trước trận mưa, ban tổ chức trải n tấm bạt hình chữ nhật lên sân, cạnh song song với trục toạ độ. Các tấm có thể chồng lên nhau. Tấm thứ i phủ hình chữ nhật có góc dưới trái (x1, y1) và góc trên phải (x2,
            y2). Tính diện tích phần sân được phủ (phần chồng chỉ tính một lần).
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n; n dòng sau, mỗi dòng x1 y1 x2 y2. <b>Kết quả ra:</b> diện tích được phủ.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>4</sup>; 0 ≤ x1 &lt; x2 ≤ 10<sup>9</sup>; 0 ≤ y1 &lt; y2 ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Kéo một đường thẳng đứng (đường quét) từ trái sang phải qua sân.</p>
          <ul>
            <li>
              <b>Sự kiện:</b> đường quét chỉ "thấy" thay đổi khi chạm cạnh trái (tấm bắt đầu phủ) hoặc cạnh phải (tấm thôi phủ). 2n sự kiện, sắp theo x.
            </li>
            <li>
              <b>Dải:</b> giữa hai sự kiện liên tiếp, phần bị phủ trên đường quét đứng yên. Diện tích dải = độ dài phủ × khoảng cách x.
            </li>
            <li>
              <b>Độ dài phủ:</b> nén các y (B12) thành các đoạn sơ cấp, dựng cây phân đoạn (F15) với cnt[nút] = số tấm phủ trọn nút và len[nút] = độ dài bị phủ trong nút. len ở gốc là độ dài phủ cần dùng.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['quet', 'cap-nhat']} cols={['x', 'độ dài phủ', 'dải', 'diện tích']} caption="Ví dụ 1: mỗi dải được cộng và mỗi sự kiện được áp dụng" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Chia dải:</b> các x của sự kiện chia sân thành các dải đứng. Trong một dải, một điểm (x, y) bị phủ khi và chỉ khi y thuộc hợp các đoạn [y1, y2) của các tấm đang "mở", không phụ thuộc x. Vậy phần bị phủ trong dải
            là hình chữ nhật (có thể gồm nhiều mảnh) cao tổng len, rộng Δx.
          </p>
          <p>
            <b>len đúng ở gốc:</b> quy nạp từ lá lên. Nút có cnt &gt; 0 bị phủ trọn; nếu không, phần bị phủ của nút là hợp phần bị phủ của hai con. Lệnh −1 luôn khớp đúng một lệnh +1 trước đó trên cùng đoạn, nên phân rã
            thành đúng các nút đã tăng: cnt không âm, không cần đẩy xuống.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Sắp 2n sự kiện và 2n giá trị y: O(n log n). Mỗi sự kiện cập nhật cây O(log n). Tổng O(n log n) thời gian, O(n) bộ nhớ.</p>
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
            Cây ở đây có m − 1 lá (các đoạn sơ cấp [ys[k], ys[k+1])), nên gọi update trên [0, m − 1) với nút giữ đoạn chỉ số [l, r) và lá khi r − l = 1. Dùng đoạn nửa mở giúp hai tấm chung cạnh không bị đếm chồng.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cập nhật trước, cộng sau"
          why={<p>Dải bên trái x phải dùng trạng thái phủ trước sự kiện. Áp dụng sự kiện trước làm tấm vừa mở được tính cả phần bên trái cạnh của nó.</p>}
          wrong={'update(...);\narea += len[1] * (x - prevX);'}
          right={'area += len[1] * (x - prevX);\nupdate(...);'}
        />
        <Mistake
          title="2. Lá là một điểm y thay vì một đoạn"
          why={<p>Nếu lá ứng với một giá trị y thì không có độ dài: phải dựng cây trên các đoạn giữa hai y liên tiếp.</p>}
          wrong={'if (l == r) len[node] = 0;  // lá là điểm'}
          right={'else if (r - l == 1) len[node] = 0;  // lá là đoạn [ys[l], ys[l+1])'}
        />
        <Mistake
          title="3. Quên trường hợp cnt về 0"
          why={<p>Khi tấm cuối cùng phủ trọn nút đóng lại, len phải tính lại từ con (hoặc 0 nếu là lá), không giữ giá trị cũ.</p>}
          wrong={'if (cnt[node] > 0) len[node] = ys[r] - ys[l];'}
          right={'if (cnt[node] > 0) len[node] = ys[r] - ys[l];\nelse if (r - l == 1) len[node] = 0;\nelse len[node] = len[2 * node] + len[2 * node + 1];'}
        />
        <Mistake
          title="4. Nhân hai int"
          why={<p>len và Δx đều tới 10<sup>9</sup>; tích tràn int ngay cả khi lưu vào long long.</p>}
          wrong={'int L = len[1], dx = x - prevX;\narea += L * dx;'}
          right={'area += len[1] * (e[0] - prevX);  // cả hai là long long'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Diện tích, chu vi hợp các hình chữ nhật trục song song.</li>
            <li>Đếm số điểm bị phủ ít nhất k lần, điểm bị phủ nhiều nhất: cùng sự kiện, cây giữ thông tin khác (max lười).</li>
            <li>Bài hai chiều có thể quy về "một chiều theo thời gian quét" + cấu trúc dữ liệu trên chiều còn lại.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chu vi hợp',
              level: 'trung bình',
              statement: <p>Như bài chính, tính chu vi của hình hợp.</p>,
              hints: [<>Cạnh dọc: |len mới − len cũ| tại mỗi sự kiện. Cạnh ngang: số đoạn rời nhau × 2 × Δx.</>],
              solution: <p>Cây giữ thêm số đoạn rời nhau và cờ phủ hai đầu mút của mỗi nút. O(n log n).</p>,
            },
            {
              title: 'Điểm phủ dày nhất',
              level: 'trung bình',
              statement: <p>Tìm số tấm lớn nhất cùng phủ một điểm.</p>,
              hints: [<>Cây phân đoạn cộng đoạn, lấy max, có lười.</>],
              solution: <p>Quét theo x, cộng ±1 trên đoạn y (đóng), xử lý +1 trước −1 nếu tính cả biên. Đáp án là max ở gốc lớn nhất từng gặp. O(n log n).</p>,
            },
            {
              title: 'Phủ ít nhất hai lần',
              level: 'khó',
              statement: <p>Tính diện tích phần sân bị phủ bởi ít nhất hai tấm.</p>,
              hints: [<>Mỗi nút giữ len1 (phủ ≥ 1) và len2 (phủ ≥ 2) theo cnt của nút.</>],
              solution: <p>cnt ≥ 2: len2 = cả đoạn; cnt = 1: len2 = len1 của hai con cộng lại; cnt = 0: len2 = len2 hai con. O(n log n).</p>,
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
