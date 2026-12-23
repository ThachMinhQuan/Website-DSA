import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { KeoDiem } from './Demo';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Trạm quan sát" file={meta.problemFile}>
          <p>
            Một trạm quan sát đặt tại A nhìn về hai cột mốc B và C. Với mỗi bộ ba điểm, đặt u = AB, v = AC. Hãy in tích vô hướng u·v, tích có hướng u×v và cho biết góc BAC là góc nhọn (<code>NHON</code>), vuông (
            <code>VUONG</code>) hay tù (<code>TU</code>). Góc 0° tính là nhọn, góc 180° tính là tù.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là q; q dòng sau, mỗi dòng sáu số xA yA xB yB xC yC. <b>Kết quả ra:</b> q dòng, mỗi dòng u·v, u×v và loại góc.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 10<sup>5</sup>; |toạ độ| ≤ 10<sup>9</sup>; B ≠ A, C ≠ A.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>Điểm và vectơ</b> đều là cặp số (x, y). Điểm là vị trí; vectơ là độ dời. Vectơ từ A đến B: AB = B − A = (xB − xA, yB − yA).
            </li>
            <li>
              <b>Tích vô hướng</b> u·v = ux·vx + uy·vy = |u|·|v|·cos θ. Dấu cho biết góc nhọn, vuông hay tù. Chia cho |u| được độ dài có dấu của hình chiếu v lên u.
            </li>
            <li>
              <b>Tích có hướng</b> u×v = ux·vy − uy·vx = |u|·|v|·sin θ (θ có hướng, từ u quay sang v). Dương: v bên trái u. Âm: bên phải. Bằng 0: cùng phương. |u×v| là diện tích hình bình hành dựng trên u, v.
            </li>
            <li>Cả hai chỉ dùng nhân và cộng số nguyên: kết quả chính xác, không qua căn hay lượng giác.</li>
          </ul>
        </div>
        <KeoDiem />
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['in']} cols={['u·v', 'u×v', 'loai']} caption="Ví dụ 1: mỗi dòng là một bộ ba điểm" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Tích vô hướng:</b> đặt u = |u|(cos α, sin α), v = |v|(cos β, sin β). Khi đó ux·vx + uy·vy = |u||v|(cos α cos β + sin α sin β) = |u||v| cos(β − α). |u|, |v| dương nên dấu u·v là dấu cos của góc giữa
            hai vectơ.
          </p>
          <p>
            <b>Tích có hướng:</b> ux·vy − uy·vx = |u||v|(cos α sin β − sin α cos β) = |u||v| sin(β − α). Diện tích hình bình hành là đáy |u| nhân chiều cao |v|·|sin(β − α)|. Dấu là dấu sin: dương khi quay từ u sang v ngược
            chiều kim đồng hồ.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi bộ ba: 4 phép trừ, 4 phép nhân, O(1). Tổng O(q) thời gian, O(1) bộ nhớ (đọc đâu xử lý đó).</p>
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
            Các bài hình học sau (K2–K12) đều dựng trên hai phép này. Nên viết sẵn <code>struct Pt {'{'} long long x, y; {'}'}</code> với hàm <code>dot</code>, <code>cross</code> và phép trừ điểm để dùng lại.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng int cho toạ độ hoặc tích"
          why={<p>Hiệu toạ độ tới 2·10<sup>9</sup> đã vượt int. Tích tới 8·10<sup>18</sup>. Tràn số không báo lỗi, chỉ in sai.</p>}
          wrong={'int ux = xb - xa, uy = yb - ya;'}
          right={'long long ux = xb - xa, uy = yb - ya;'}
        />
        <Mistake
          title="2. Đảo thứ tự trong tích có hướng"
          why={<p>u×v = −(v×u). Đảo thứ tự làm đổi dấu, mọi kết luận trái/phải bị ngược.</p>}
          wrong={'long long cross = vx * uy - vy * ux;  // đây là v×u'}
          right={'long long cross = ux * vy - uy * vx;  // u×v'}
        />
        <Mistake
          title="3. Xét góc bằng số thực"
          why={<p>Góc vuông tính qua acos có thể ra 89,99999999. So sánh với 90 bằng == là sai.</p>}
          wrong={'double g = acos(dot / (sqrt(u2) * sqrt(v2))) * 180 / M_PI;\nif (g == 90) ...'}
          right={'if (dot == 0) ...  // so số nguyên, đúng tuyệt đối'}
        />
        <Mistake
          title="4. Nhầm điểm với vectơ"
          why={<p>Tích của hai toạ độ điểm B, C (không trừ A) là vectơ OB, OC tính từ gốc toạ độ, không phải từ trạm A.</p>}
          wrong={'long long dot = xb * xc + yb * yc;'}
          right={'long long dot = (xb - xa) * (xc - xa) + (yb - ya) * (yc - ya);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Hỏi góc nhọn/vuông/tù, vuông góc, hình chiếu: tích vô hướng.</li>
            <li>Hỏi trái/phải, cùng phương, diện tích tam giác hay hình bình hành: tích có hướng.</li>
            <li>Toạ độ nguyên và đề cần đáp án chính xác: giữ mọi thứ bằng số nguyên, tránh sqrt, atan2, acos.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Diện tích tam giác',
              level: 'dễ',
              statement: <p>Cho ba điểm nguyên A, B, C. In diện tích tam giác ABC với đúng một chữ số thập phân.</p>,
              hints: [<>Diện tích = |AB × AC| / 2; phần lẻ chỉ có thể là ,0 hoặc ,5.</>],
              solution: <p>Tính c = |AB × AC| bằng long long, in c / 2 rồi ",0" hoặc ",5" tuỳ c chẵn hay lẻ. Không cần số thực.</p>,
            },
            {
              title: 'Tam giác vuông',
              level: 'dễ',
              statement: <p>Cho ba điểm nguyên. Cho biết chúng có tạo thành tam giác vuông không.</p>,
              hints: [<>Trước hết phải là tam giác: AB × AC ≠ 0.</>],
              solution: <p>Là tam giác vuông khi tích có hướng khác 0 và một trong ba tích vô hướng tại A, B, C bằng 0.</p>,
            },
            {
              title: 'Hình chữ nhật',
              level: 'trung bình',
              statement: <p>Cho bốn điểm nguyên theo thứ tự A, B, C, D. Kiểm tra ABCD có là hình chữ nhật (khác suy biến) không.</p>,
              hints: [<>Hình bình hành có một góc vuông: AB + CD = 0 (cạnh đối bằng và ngược hướng) và AB·AD = 0.</>],
              solution: <p>Kiểm tra B − A = C − D, (B − A)·(D − A) = 0 và (B − A)×(D − A) ≠ 0. O(1).</p>,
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
