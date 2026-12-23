# Data Structures & Algorithms

Trang web tĩnh mô phỏng thuật toán cho học sinh ôn chuyên Tin và học sinh giỏi Tin học. Mỗi bài cho em nhập dữ liệu của mình, xem thuật toán chạy từng bước trên hình, thấy dòng code C++ và Python đang chạy, bảng biến và lời giải thích.

Người biên soạn: Thạch Minh Quân, Giảng viên Công nghệ thông tin.

## Chạy trên máy

Cần Node.js 20 trở lên. Để chạy `npm run verify` cần thêm `g++` (C++17) và Python 3 (trên Windows gọi bằng `py`).

```bash
npm install
npm run dev        # mở http://localhost:5173
npm test           # kiểm thử phần lõi (Vitest)
npm run verify     # kiểm code C++/Python của mọi bài, xem mục bên dưới
npm run build      # kiểm kiểu rồi đóng gói vào dist/
npm run e2e        # kiểm giao diện bằng Playwright, chụp ảnh vào build/screenshots
npm run tien-do    # sinh TIEN_DO.md trên máy (không đưa lên git)
```

`npm run e2e` dùng Microsoft Edge có sẵn trên máy. Muốn dùng Chromium của Playwright thì chạy `npx playwright install chromium` rồi đặt biến môi trường `PW_CHANNEL=chromium`.

## `npm run verify` kiểm những gì

Với từng bài trong `src/lessons/`:

1. Biên dịch mọi tệp `code*.cpp` bằng `g++ -std=c++17 -O2 -Wall`. Có cảnh báo cũng tính là lỗi.
2. Chạy các ví dụ trong đề với mọi bản C++ và Python.
3. Sinh 200 bộ ngẫu nhiên nhỏ (`gen.py <seed> small`), so kết quả với lời giải trâu `brute.py`. Bài có nhiều đáp án đúng (cái túi) dùng `check.py` để chấm.
4. So kết quả của hàm `solve` trong `trace.ts` (chính là generator chạy trên web) với `code.cpp`.
5. Kiểm neo: mọi `// @ten` trong C++ phải có `# @ten` tương ứng trong Python và ngược lại; mọi neo mà generator dùng phải có trong cả hai tệp.
6. Đo thời gian bộ lớn nhất (`gen.py 1 max`), ghi vào `src/generated/timings.json` để mục Độ phức tạp hiển thị số đo thật.

Thêm `--tests=30` để chạy nhanh, hoặc liệt kê mã bài: `npm run verify -- B6 G11`.

## Thêm một bài mới

Ví dụ thêm bài `A4` (Sàng Eratosthenes):

1. Tạo thư mục `src/lessons/a4-sang-eratosthenes/` gồm:
   - `code.cpp`, `code.py`: lời giải đọc từ stdin, có khối `// @file-io-begin` … `// @file-io-end` để bật đọc tệp `.INP/.OUT`. Gắn neo cuối dòng: `// @danh-dau` (C++), `# @danh-dau` (Python).
   - `brute.py`: lời giải trâu, chậm nhưng chắc đúng.
   - `gen.py`: `python gen.py <seed> small` in bộ nhỏ, `python gen.py <seed> max` in bộ lớn nhất.
   - `meta.ts`: mã bài, tên tệp, độ phức tạp, bài nên học trước, ví dụ trong đề.
   - `trace.ts`: phần lõi mô phỏng (`SimCore`): `parse` kiểm dữ liệu vào và báo lỗi rõ dòng nào, `presets` (thường, biên, xấu nhất), `random`, `generate` sinh từng `Step` với `anchor` trùng neo trong code; thêm hàm `solve(text)` trả kết quả để verify so với C++.
   - `View.tsx`: vẽ một bước bằng các renderer trong `src/renderers/` (mảng, lưới, cây, đồ thị).
   - `sim.tsx`: gộp lõi, View và ghi chú từng dòng code (`lineNotes`).
   - `quiz.ts`: 4 câu tự kiểm tra có giải thích.
   - `index.tsx`: nội dung 12 mục theo đúng thứ tự trong `SECTIONS` (`src/components/lesson/Blocks.tsx`).
2. Đăng ký trong `src/lessons/registry.ts`. Verify tự tìm mọi thư mục có `code.cpp`, không cần khai báo thêm.
3. Chạy `npm run verify -- A4`, `npm test`, `npm run e2e`, `npm run tien-do`.

Bài cũ là mẫu tốt nhất: B6 (mảng), C6 (cây quay lui, lưới), E7 (bảng QHĐ), F15 (cây phân đoạn), G11 (đồ thị có sửa bằng chuột).

## Đăng lên GitHub Pages

Dự án dùng `HashRouter` và `base: './'`, nên chạy được ở bất kỳ đường dẫn con nào, không cần cấu hình chuyển hướng.

1. Đẩy mã lên nhánh `main` của một kho GitHub.
2. Vào Settings → Pages, chọn Source là "GitHub Actions".
3. Workflow `.github/workflows/deploy.yml` sẽ chạy `npm test`, `npm run verify`, `npm run build` rồi đăng thư mục `dist/`. Nếu verify báo sai, trang không được đăng.

Có thể đăng tay: `npm run build` rồi chép thư mục `dist/` lên bất kỳ máy chủ tĩnh nào.

## Các quyết định khi làm

- Nội dung bài viết bằng `index.tsx` thay vì MDX: ít công cụ hơn, kiểm kiểu được, và các khối như bảng chạy tay hay ảnh chụp mô phỏng lấy thẳng từ generator.
- Tô màu code bằng Prism theo từng dòng (nhẹ hơn Shiki, đủ cho C++ và Python), công thức bằng KaTeX.
- Mỗi bài tải riêng khi mở; trang chủ chỉ tải mô phỏng B6 khi cần.
- C6 dùng biến thể có ô cấm `#` để bài khác bản giải trên mạng và mô phỏng có thêm trường hợp; bàn trống vẫn là bài N quân hậu quen thuộc.
- E7 in ra tập vật được chọn nên có nhiều đáp án đúng; verify chấm bằng `check.py`.
- G11 cho nhập trọng số âm trong mô phỏng (có cảnh báo) để em thấy Dijkstra chốt sai; lời giải chuẩn và đề bài vẫn yêu cầu trọng số không âm.
- Tiến độ học lưu trong `localStorage` của trình duyệt; nếu trình duyệt chặn thì giữ trong bộ nhớ và báo cho người học. Trang Tiến độ có xuất và nhập lại tệp JSON.
