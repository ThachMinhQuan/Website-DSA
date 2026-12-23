# F13. Quỹ lớp: cộng vào một ô và hỏi tổng đoạn, bằng cây Fenwick (BIT).
# bit[i] giữ tổng của đoạn (i - lowbit(i), i], với lowbit(i) = i & -i là bit 1 thấp nhất của i.
# Cộng: đi lên i += lowbit(i). Tổng tiền tố: đi xuống i -= lowbit(i). Cả hai O(log n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("QUYLOP.INP"):
        sys.stdin = open("QUYLOP.INP", "r")
        sys.stdout = open("QUYLOP.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    bit = [0] + data[2:2 + n]
    # dựng O(n): mỗi ô đẩy tổng của mình lên ô cha i + lowbit(i)
    for i in range(1, n + 1):
        p = i + (i & -i)
        if p <= n: bit[p] += bit[i]  # @dung
    out = []
    pos = 2 + n
    for _ in range(q):
        t, u, v = data[pos], data[pos + 1], data[pos + 2]
        pos += 3
        if t == 1:
            i = u
            while i <= n:
                bit[i] += v  # @cong
                i += i & -i
        else:
            s = 0
            i = v
            while i > 0:
                s += bit[i]  # @tong
                i -= i & -i
            i = u - 1
            while i > 0:
                s -= bit[i]
                i -= i & -i
            out.append(s)  # @hoi
    print("\n".join(map(str, out)))


main()
