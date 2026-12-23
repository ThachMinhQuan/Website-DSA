# F14. Vườn cây: cộng vào một ô của lưới và hỏi tổng một hình chữ nhật, bằng Fenwick hai chiều.
# bit[i][j] giữ tổng hình chữ nhật hàng (i - lowbit(i), i], cột (j - lowbit(j), j].
# Hai vòng Fenwick lồng nhau: mỗi thao tác O(log n · log m).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("VUONCAY.INP"):
        sys.stdin = open("VUONCAY.INP", "r")
        sys.stdout = open("VUONCAY.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[0], data[1], data[2]
    bit = [[0] * (m + 1) for _ in range(n + 1)]

    def add(x, y, v):
        i = x
        while i <= n:
            row = bit[i]
            j = y
            while j <= m:
                row[j] += v  # @cong
                j += j & -j
            i += i & -i

    # tổng hình chữ nhật (1, 1) .. (x, y)
    def prefix(x, y):
        s = 0
        i = x
        while i > 0:
            row = bit[i]
            j = y
            while j > 0:
                s += row[j]  # @tong
                j -= j & -j
            i -= i & -i
        return s

    out = []
    pos = 3
    for _ in range(q):
        if data[pos] == 1:
            add(data[pos + 1], data[pos + 2], data[pos + 3])
            pos += 4
        else:
            x1, y1, x2, y2 = data[pos + 1:pos + 5]
            pos += 5
            # bao hàm loại trừ: lớn − trên − trái + góc bị trừ hai lần
            out.append(prefix(x2, y2) - prefix(x1 - 1, y2) - prefix(x2, y1 - 1) + prefix(x1 - 1, y1 - 1))  # @hoi
    print("\n".join(map(str, out)))


main()
