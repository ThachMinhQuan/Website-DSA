# F20. Mã khoá: thêm số vào kho, hỏi x XOR y lớn nhất với y trong kho, bằng Trie nhị phân.
# Mỗi số là một đường 30 cạnh từ gốc, đi từ bit cao xuống bit thấp. Muốn XOR lớn, ở mỗi bit ưu tiên
# đi nhánh có bit NGƯỢC với bit của x (bit đó của XOR bằng 1); bit cao quan trọng hơn mọi bit thấp cộng lại.
import os
import sys

B = 30  # các số < 2^30


def main():
    # @file-io-begin
    if os.path.exists("MAKHOA.INP"):
        sys.stdin = open("MAKHOA.INP", "r")
        sys.stdout = open("MAKHOA.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    q = data[0]
    nx = [0, 0]  # nx[2u + b] = con theo bit b của nút u; nút 0 là gốc; 0 nghĩa là chưa có
    empty = True
    out = []
    for k in range(q):
        t, x = data[1 + 2 * k], data[2 + 2 * k]
        u = 0
        if t == 1:
            empty = False
            for i in range(B - 1, -1, -1):
                b = x >> i & 1
                if not nx[2 * u + b]:
                    nx[2 * u + b] = len(nx) // 2  # @tao
                    nx += (0, 0)
                u = nx[2 * u + b]  # @xuong
        else:
            if empty:
                out.append(-1)  # @rong
                continue
            res = 0
            for i in range(B - 1, -1, -1):
                b = x >> i & 1
                if nx[2 * u + (b ^ 1)]:
                    res |= 1 << i  # @nguoc
                    u = nx[2 * u + (b ^ 1)]
                else:
                    u = nx[2 * u + b]  # @cung
            out.append(res)  # @hoi
    print("\n".join(map(str, out)))


main()
