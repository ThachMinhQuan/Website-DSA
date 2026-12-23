# B9. Mảng cộng dồn hai chiều: tổng mọi hình chữ nhật con trong O(1) mỗi truy vấn
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("CONGDON.INP"):
        sys.stdin = open("CONGDON.INP", "r")
        sys.stdout = open("CONGDON.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    pos = 3
    # P[i][j] = tổng các ô (x, y) với 1 <= x <= i, 1 <= y <= j; hàng 0 và cột 0 bằng 0
    P = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        row, up = P[i], P[i - 1]
        for j in range(1, m + 1):
            row[j] = int(data[pos]) + up[j] + row[j - 1] - up[j - 1]  # @dung
            pos += 1
    out = []
    for _ in range(q):
        r1, c1, r2, c2 = map(int, data[pos:pos + 4])
        pos += 4
        s = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]  # @truy-van
        out.append(s)                                  # @in-kq
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
