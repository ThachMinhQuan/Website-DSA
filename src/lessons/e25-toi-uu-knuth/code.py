# E25. Xẻ gỗ: thanh dài L, phải cắt tại m vị trí; mỗi lần cắt một khúc tốn đúng chiều dài khúc đó.
# Điểm x[0] = 0 < x[1] < ... < x[m] < x[m+1] = L. dp[i][j] = chi phí cắt hết các điểm nằm giữa x[i] và x[j]:
#   dp[i][j] = x[j] - x[i] + min_{i<k<j} dp[i][k] + dp[k][j].
# Tối ưu Knuth: opt[i][j-1] <= opt[i][j] <= opt[i+1][j], nên chỉ thử k trong khoảng đó. Tổng O(m^2).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("XEGO.INP"):
        sys.stdin = open("XEGO.INP", "r")
        sys.stdout = open("XEGO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    L, m = int(data[0]), int(data[1])
    x = [0] + sorted(int(v) for v in data[2 : 2 + m]) + [L]
    n = m + 2
    dp = [[0] * n for _ in range(n)]
    opt = [[0] * n for _ in range(n)]
    for i in range(n - 1):
        opt[i][i + 1] = i + 1  # @co-so
    for length in range(2, n):
        for i in range(n - length):
            j = i + length
            lo = max(opt[i][j - 1], i + 1)
            hi = min(opt[i + 1][j], j - 1)
            row = dp[i]
            best = -1
            bk = lo
            for k in range(lo, hi + 1):
                val = row[k] + dp[k][j]  # @thu
                if best < 0 or val < best:
                    best = val
                    bk = k
            opt[i][j] = bk
            row[j] = best + x[j] - x[i]  # @ghi
    print(dp[0][n - 1])  # @in-kq


main()
