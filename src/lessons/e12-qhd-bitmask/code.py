# E12. Người du lịch: xuất phát từ thành phố 1, đi qua mọi thành phố đúng một lần rồi về 1, tổng đường ngắn nhất.
# dp[mask][j] = đường ngắn nhất xuất phát từ 0, đi đúng các thành phố trong mask, đang đứng ở j.
import os
import sys
from operator import add


def main():
    # @file-io-begin
    if os.path.exists("DULICH.INP"):
        sys.stdin = open("DULICH.INP", "r")
        sys.stdout = open("DULICH.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [[int(data[1 + i * n + j]) for j in range(n)] for i in range(n)]
    col = [[c[i][j] for i in range(n)] for j in range(n)]  # col[j][i] = c[i][j]
    INF = 1 << 60
    full = (1 << n) - 1
    dp = [[INF] * n for _ in range(1 << n)]
    dp[1][0] = 0  # @co-so
    # mask lẻ (chứa thành phố 0), tăng dần nên tập con đã tính trước
    for mask in range(3, full + 1, 2):
        row = dp[mask]
        for j in range(1, n):
            if mask >> j & 1:
                # dp[prev][i] = INF với i không thuộc prev, nên lấy min trên cả hàng là đủ
                row[j] = min(map(add, dp[mask ^ (1 << j)], col[j]))  # @chuyen
    best, last = INF, 0
    for j in range(1, n):
        if dp[full][j] + c[j][0] < best:
            best, last = dp[full][j] + c[j][0], j  # @ve
    # truy vết ngược: ở (mask, j) tìm i nhỏ nhất cho ra đúng dp[mask][j]
    path = []
    mask, j = full, last
    while j != 0:  # @truy-vet
        path.append(j)
        prev = mask ^ (1 << j)
        for i in range(n):
            if prev >> i & 1 and dp[prev][i] + c[i][j] == dp[mask][j]:
                mask, j = prev, i
                break
    print(best)
    print(" ".join(["1"] + [str(v + 1) for v in reversed(path)] + ["1"]))  # @in-kq


main()
