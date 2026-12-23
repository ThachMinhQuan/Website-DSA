# L6. Đỉnh núi (bài tương tác): dãy độ cao a_1..a_n tăng ngặt rồi giảm ngặt (đỉnh có thể ở đầu hoặc cuối), bị giấu.
# Mỗi câu hỏi "? i" được trả lời a_i. Tìm vị trí đỉnh, in "! p", dùng không quá 2·⌈log2 n⌉ câu hỏi.
# Để tự kiểm tra ở nhà, ta viết TRÌNH CHẤM GIẢ LẬP: đọc cả dãy từ tệp, hàm ask(i) in câu hỏi ra kết quả
# rồi trả lời bằng a_i. Khi nộp bài tương tác thật, chỉ thay thân hàm ask.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("DINHNUI.INP"):
        sys.stdin = open("DINHNUI.INP", "r")
        sys.stdout = open("DINHNUI.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    hidden = [0] + [int(v) for v in data[1:1 + n]]  # chỉ trình chấm giả lập được nhìn
    out = []

    def ask(i):
        out.append(f"? {i}")  # @hoi
        # Bài tương tác thật: print(f"? {i}", flush=True); return int(input())
        return hidden[i]

    lo, hi = 1, n  # đỉnh nằm trong [lo, hi]
    while lo < hi:
        mid = (lo + hi) // 2
        x, y = ask(mid), ask(mid + 1)
        if x < y:
            lo = mid + 1  # @so-sanh
        else:
            hi = mid  # @thu-hep
    out.append(f"! {lo}")  # @ket-luan
    print("\n".join(out))


main()
