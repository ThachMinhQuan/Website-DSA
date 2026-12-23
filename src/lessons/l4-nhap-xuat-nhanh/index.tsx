import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';

const TEMPLATE_CPP = `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    if (fopen("TENBAI.INP", "r")) {          // có tệp thì đọc tệp, không thì đọc bàn phím
        freopen("TENBAI.INP", "r", stdin);
        freopen("TENBAI.OUT", "w", stdout);
    }
    long long n;
    cin >> n;
    // ...
    cout << n << '\\n';                       // '\\n', không dùng endl
    return 0;
}`;

const TEMPLATE_PY = `import os, sys

def main():
    if os.path.exists("TENBAI.INP"):
        sys.stdin = open("TENBAI.INP")
        sys.stdout = open("TENBAI.OUT", "w")
    data = sys.stdin.buffer.read().split()   # đọc một lần, tách theo khoảng trắng
    n = int(data[0])
    out = []
    # ... out.append(str(...))
    sys.stdout.write("\\n".join(out) + "\\n")  # ghi một lần

main()`;

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Đọc nhanh" file={meta.problemFile}>
          <p>Máy đo ghi lại n số nguyên vào tệp, ngăn cách bởi khoảng trắng bất kỳ (dấu cách, tab, xuống dòng kiểu Linux hay Windows). Hãy in tổng các số và số lớn nhất.</p>
          <p>
            <b>Dữ liệu vào:</b> số n, sau đó n số nguyên a<sub>i</sub>. <b>Kết quả ra:</b> dòng 1 là tổng, dòng 2 là số lớn nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>; |a<sub>i</sub>| ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p className="text-sm text-muted">Ví dụ 2 là tệp soạn trên Windows: mỗi dòng kết thúc bằng hai ký tự \r\n.</p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>Vì sao cin chậm:</b> mặc định cin đồng bộ với scanf và đẩy cout ra trước mỗi lần đọc. Hai dòng <code>ios_base::sync_with_stdio(false); cin.tie(nullptr);</code> bỏ cả hai việc đó, đủ nhanh cho đa số đề.
            </li>
            <li>
              <b>Tự đọc:</b> khi dữ liệu cỡ chục MB, lấy cả khối byte bằng fread rồi tự ghép chữ số: x = x·10 + chữ số. Mỗi ký tự chỉ tốn vài phép tính.
            </li>
            <li>
              <b>Tệp INP/OUT:</b> đề thi trong nước thường đọc TENBAI.INP, ghi TENBAI.OUT. Đoạn <code>if (fopen(...))</code> giúp cùng một chương trình chạy được cả khi có tệp và khi nhập tay.
            </li>
          </ul>
          <p>Bản mẫu nên chép sẵn vào đầu mọi bài:</p>
          <pre className="overflow-x-auto rounded border p-3 text-xs">{TEMPLATE_CPP}</pre>
          <pre className="overflow-x-auto rounded border p-3 text-xs">{TEMPLATE_PY}</pre>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['chu-so', 'xong']} cols={['đang đọc', 'x']} caption="Ví dụ 1: x qua từng chữ số" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Ghép chữ số:</b> đọc các chữ số d<sub>1</sub>d<sub>2</sub>…d<sub>k</sub> từ trái sang, sau bước thứ j thì x bằng số tạo bởi j chữ số đầu. Thêm chữ số mới: mọi chữ số cũ lên một hàng (nhân 10), chữ số mới vào hàng
            đơn vị.
          </p>
          <p>
            <b>Ký tự kết thúc:</b> số dừng ở ký tự đầu tiên không phải chữ số. Ký tự đó bị đọc mất, nhưng theo đề nó luôn là khoảng trắng (hoặc hết tệp), nên không ảnh hưởng số tiếp theo.
          </p>
          <p>
            <b>Tràn số:</b> mỗi |a<sub>i</sub>| ≤ 10<sup>9</sup> vừa int, nhưng tổng tới 2·10<sup>14</sup> phải dùng long long.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi ký tự được xét đúng một lần: O(độ dài dữ liệu). Với 10<sup>6</sup> số (khoảng 11 MB), cin chưa tắt đồng bộ có thể mất hơn 1 giây, cin đã tắt đồng bộ khoảng 0,1–0,2 giây, fread tự đọc nhanh hơn thêm vài lần.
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
          <p>Chỉ tự viết hàm đọc khi thật sự cần. Đa số bài, bản mẫu với hai dòng tắt đồng bộ là đủ và ít rủi ro hơn.</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Sai tên tệp"
          why={<p>Viết nhầm chữ thường, thiếu phần mở rộng hay sai tên bài: trình chấm không tìm thấy kết quả, cả bài 0 điểm dù thuật toán đúng.</p>}
          wrong={'freopen("docnhanh.inp", "r", stdin);\nfreopen("DOCNHANH.out.txt", "w", stdout);'}
          right={'freopen("DOCNHANH.INP", "r", stdin);\nfreopen("DOCNHANH.OUT", "w", stdout);'}
        />
        <Mistake
          title="2. endl trong vòng lặp"
          why={<p>Mỗi endl ép ghi ra tệp ngay. In 10<sup>6</sup> dòng có thể chậm thêm cả giây.</p>}
          wrong={'for (...) cout << ans[i] << endl;'}
          right={"for (...) cout << ans[i] << '\\n';"}
        />
        <Mistake
          title="3. Trộn scanf với cin sau khi tắt đồng bộ"
          why={<p>Hai bộ đệm khác nhau, dữ liệu bị đọc sai thứ tự hoặc thiếu.</p>}
          wrong={'ios_base::sync_with_stdio(false);\ncin >> n;\nscanf("%d", &m);'}
          right={'ios_base::sync_with_stdio(false);\ncin >> n >> m;'}
        />
        <Mistake
          title="4. In thừa thông báo"
          why={<p>Trình chấm so kết quả từng từ. Dòng "Nhap n:" hay "Ket qua la" làm sai cả test.</p>}
          wrong={'cout << "Nhap n: ";\ncin >> n;\ncout << "Tong = " << s;'}
          right={"cin >> n;\ncout << s << '\\n';"}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Dữ liệu vào hoặc ra cỡ 10<sup>5</sup> số trở lên: luôn dùng bản mẫu tắt đồng bộ.</li>
            <li>Dữ liệu cỡ 10<sup>6</sup>–10<sup>7</sup> số, giới hạn thời gian chặt: cân nhắc fread tự đọc.</li>
            <li>Đề ghi tên tệp .INP/.OUT: kiểm tra kỹ tên, chạy thử với tệp thật trước khi nộp.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Ghi nhanh',
              level: 'dễ',
              statement: <p>Viết hàm writeInt(long long x) tự đổi số thành chữ số, ghép vào bộ đệm và ghi ra bằng fwrite khi đầy.</p>,
              hints: [<>Lấy chữ số bằng x % 10 rồi đảo ngược. Xử lý x = 0 và x âm riêng.</>],
              solution: <p>Ghi các chữ số vào mảng tạm theo thứ tự ngược, rồi chép ngược vào bộ đệm. Cuối chương trình nhớ gọi fwrite phần còn lại.</p>,
            },
            {
              title: 'Đọc đến hết tệp',
              level: 'dễ',
              statement: <p>Dữ liệu không cho trước n: đọc các số tới hết tệp và in tổng.</p>,
              hints: [<>while (cin &gt;&gt; x) dừng khi hết dữ liệu.</>],
              solution: <p>Trong C++ dùng while (cin &gt;&gt; x); trong Python dùng sys.stdin.read().split() rồi cộng tất cả.</p>,
            },
            {
              title: 'Đọc xâu có dấu cách',
              level: 'trung bình',
              statement: <p>Dòng 1 là n, n dòng sau mỗi dòng là họ tên có dấu cách. In các tên theo thứ tự ngược.</p>,
              hints: [<>Sau cin &gt;&gt; n, ký tự xuống dòng còn trong bộ đệm: getline đầu tiên sẽ đọc ra xâu rỗng.</>],
              solution: <p>Gọi cin.ignore() hoặc getline một lần bỏ đi trước vòng lặp, sau đó getline n lần. Nhớ bỏ \r cuối xâu nếu tệp từ Windows.</p>,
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
