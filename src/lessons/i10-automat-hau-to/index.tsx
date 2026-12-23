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
        <Problem name="Tra cứu" file={meta.problemFile}>
          <p>
            Cho xâu s. Dựng automat hậu tố (automat nhỏ nhất nhận đúng các hậu tố của s) và in số trạng thái của nó, kể cả trạng thái gốc. In tiếp số xâu con khác nhau của s. Cuối cùng trả lời q truy vấn: xâu
            p xuất hiện bao nhiêu lần trong s (mọi vị trí, được chồng nhau)?
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là s; dòng 2 là q; q dòng sau, mỗi dòng một xâu p. Chỉ có chữ thường. <b>Kết quả ra:</b> số trạng thái; số xâu con khác nhau; q dòng kết quả truy vấn.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ |s| ≤ 10<sup>5</sup>, 1 ≤ q ≤ 10<sup>4</sup>, tổng độ dài các p ≤ 10<sup>5</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Trie của mọi hậu tố có O(n²) nút. Automat hậu tố gộp các nút "giống nhau" lại, chỉ còn ≤ 2n trạng thái:</p>
          <ul>
            <li>
              <b>endpos(x):</b> tập vị trí kết thúc các lần xuất hiện của x. Xâu "b" trong "abbb" có endpos {'{2, 3, 4}'}, "bb" có {'{3, 4}'}. Các xâu cùng endpos gộp thành một trạng thái.
            </li>
            <li>
              <b>len và link:</b> một trạng thái chứa các hậu tố của xâu dài nhất của nó, độ dài liên tiếp. len là độ dài lớn nhất; link chỉ tới trạng thái của hậu tố ngắn hơn kế tiếp (endpos rộng hơn).
            </li>
            <li>
              <b>Thêm ký tự c:</b> tạo trạng thái mới cho cả xâu; đi chuỗi link từ trạng thái cuối, hậu tố nào chưa có cạnh c thì nối cạnh. Gặp hậu tố p đã có cạnh c tới q: nếu q "vừa khít" (len(q) = len(p) + 1)
              thì link tới q; nếu không thì q đang chứa cả xâu dài không có endpos mới, phải <b>tách</b> q thành hai.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['tao', 'lien-ket', 'tach']} cols={['ký tự', 'cur', 'len', 'q', 'link', 'clone', 'len clone']} caption="Ví dụ 1: dựng automat của abbb" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bất biến: sau khi thêm s[0..i], mỗi trạng thái là đúng một lớp endpos của s[0..i]. Thêm c, vị trí mới i + 1 chỉ được thêm vào endpos của các hậu tố của s[0..i]c. Các hậu tố này, từ dài đến ngắn,
            nằm trên chuỗi link của last nối thêm c. Hậu tố chưa từng xuất hiện (chưa có cạnh c) thuộc lớp mới cur. Hậu tố đầu tiên đã xuất hiện là xâu(p) + c thuộc q; mọi hậu tố ngắn hơn cũng đã xuất hiện.
            Nếu len(q) = len(p) + 1 thì xâu dài nhất của q chính là hậu tố đó, cả lớp q nhận thêm vị trí i + 1 đồng loạt. Nếu không, chỉ các xâu dài ≤ len(p) + 1 của q nhận thêm, phần dài hơn thì không, nên
            phải tách thành hai lớp.
          </p>
          <p>
            Số lần xuất hiện của x là |endpos(x)|. Mỗi vị trí kết thúc được "sinh" đúng một lần ở trạng thái tạo ra khi thêm ký tự đó (cnt = 1, bản sao cnt = 0), rồi lan lên mọi trạng thái trên chuỗi link.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Tối đa 2n − 1 trạng thái và 3n − 4 cạnh chuyển. Tổng số bước đi chuỗi link trong lúc dựng là O(n) (khấu hao), mỗi lần tách chép mảng cạnh O(σ). Dựng O(n·σ) với mảng 26 cạnh (C++), O(n) với map
            (Python). Cộng dồn O(n), mỗi truy vấn O(|p|). Bộ nhớ O(n·σ).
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
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Thứ tự "len giảm dần" có thể lấy bằng sắp xếp đếm vì len ≤ n (code C++ làm vậy). Không được cộng dồn theo thứ tự tạo trạng thái: bản sao tạo sau nhưng nằm trên đường link của trạng thái tạo trước.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Bản sao không chép cạnh của q"
          why={<p>Bản sao phải đi được tiếp như q (cùng phần đuôi), thiếu cạnh làm truy vấn trả 0 sai.</p>}
          wrong={'int clone = newState(len_[p] + 1, link_[q], 0);'}
          right={'int clone = newState(len_[p] + 1, link_[q], 0);\nnxt[clone] = nxt[q];'}
        />
        <Mistake
          title="2. Cho bản sao cnt = 1"
          why={<p>Bản sao không ứng với vị trí kết thúc mới nào; đặt 1 làm mọi số lần xuất hiện qua nó bị thừa.</p>}
          wrong={'int clone = newState(len_[p] + 1, link_[q], 1);'}
          right={'int clone = newState(len_[p] + 1, link_[q], 0);'}
        />
        <Mistake
          title="3. Chuyển cạnh của mọi p về bản sao"
          why={<p>Chỉ chuyển các cạnh c đang trỏ tới q; dừng khi gặp cạnh trỏ chỗ khác, nếu không sẽ phá các trạng thái khác.</p>}
          wrong={'while (p != -1) { nxt[p][c] = clone; p = link_[p]; }'}
          right={'while (p != -1 && nxt[p][c] == q) {\n    nxt[p][c] = clone;\n    p = link_[p];\n}'}
        />
        <Mistake
          title="4. Cộng dồn theo thứ tự tạo"
          why={<p>Bản sao có chỉ số lớn hơn nhưng len nhỏ hơn một số trạng thái nằm dưới nó trên cây link: cnt bị cộng đi trước khi đủ.</p>}
          wrong={'for (int v = m - 1; v > 0; v--) cnt_[link_[v]] += cnt_[v];'}
          right={'// order: trạng thái theo len tăng dần\nfor (int i = m - 1; i > 0; i--) cnt_[link_[order[i]]] += cnt_[order[i]];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Nhiều truy vấn "p có là xâu con không / xuất hiện mấy lần" trên một xâu cố định: đi cạnh O(|p|).</li>
            <li>Đếm xâu con khác nhau, xâu con chung dài nhất của hai xâu (đi xâu thứ hai trên automat của xâu thứ nhất).</li>
            <li>Xâu con thứ k theo thứ tự từ điển: đếm số đường đi từ mỗi trạng thái (QHĐ trên DAG).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Xâu con chung dài nhất',
              level: 'trung bình',
              statement: <p>Cho A, B (≤ 10^5). Tìm độ dài xâu con chung dài nhất.</p>,
              hints: [<>Dựng automat của A, đi B; thiếu cạnh thì lùi theo link và đặt độ dài khớp = len(link).</>],
              solution: <p>Giữ (v, l); đọc c: lùi đến khi có cạnh c (l = len(v) mỗi lần lùi), rồi đi và l++. Đáp án là max l. O(|A| + |B|).</p>,
            },
            {
              title: 'Xâu con xuất hiện ít nhất k lần',
              level: 'trung bình',
              statement: <p>Tìm độ dài lớn nhất của xâu con xuất hiện ít nhất k lần.</p>,
              hints: [<>Sau khi cộng dồn, xét các trạng thái có cnt ≥ k.</>],
              solution: <p>Đáp án là max len(v) với cnt(v) ≥ k. O(n).</p>,
            },
            {
              title: 'Xâu con thứ k',
              level: 'khó',
              statement: <p>In xâu con khác nhau thứ k theo thứ tự từ điển.</p>,
              hints: [<>paths(v) = 1 + Σ paths(nxt[v][c]): số xâu bắt đầu từ v.</>],
              solution: <p>Tính paths theo len giảm dần; từ gốc, duyệt c theo thứ tự, trừ k cho paths của nhánh bỏ qua, đi vào nhánh chứa k. O(n·σ).</p>,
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
