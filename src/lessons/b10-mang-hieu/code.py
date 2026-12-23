# B10. Mảng hiệu hai chiều: k lần cộng v vào một hình chữ nhật, rồi in cả lưới
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("MANGHIEU.INP"):
        sys.stdin = open("MANGHIEU.INP", "r")
        sys.stdout = open("MANGHIEU.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    # D có thêm hàng n + 1, cột m + 1 để ghi dấu trừ ở mép; hàng 0, cột 0 bằng 0
    D = [[0] * (m + 2) for _ in range(n + 2)]
    pos = 3
    for _ in range(k):
        r1, c1, r2, c2, v = map(int, data[pos:pos + 5])
        pos += 5
        D[r1][c1] += v  # @danh-dau
        D[r1][c2 + 1] -= v
        D[r2 + 1][c1] -= v
        D[r2 + 1][c2 + 1] += v
    # cộng dồn hai chiều ngay trên D: D[i][j] trở thành giá trị thật của ô (i, j)
    out = []
    for i in range(1, n + 1):
        row, up = D[i], D[i - 1]
        for j in range(1, m + 1):
            row[j] += up[j] + row[j - 1] - up[j - 1]  # @cong-don
        out.append(" ".join(map(str, row[1:m + 1])))  # @in-kq
    sys.stdout.write("\n".join(out) + "\n")


main()
