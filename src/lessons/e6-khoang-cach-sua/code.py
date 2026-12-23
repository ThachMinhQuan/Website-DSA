# E6. Khoảng cách chỉnh sửa (Levenshtein): số phép chèn, xóa, thay ít nhất để biến s thành t
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("SUAXAU.INP"):
        sys.stdin = open("SUAXAU.INP", "r")
        sys.stdout = open("SUAXAU.OUT", "w")
    # @file-io-end
    s, t = sys.stdin.read().split()[:2]
    n, m = len(s), len(t)
    # dp[i][j] = số phép ít nhất biến s[:i] thành t[:j]
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        dp[i][0] = i
    for j in range(m + 1):
        dp[0][j] = j  # @co-so
    for i in range(1, n + 1):
        prev, row, si = dp[i - 1], dp[i], s[i - 1]
        for j in range(1, m + 1):
            if si == t[j - 1]:
                row[j] = prev[j - 1]  # @giong
            else:
                row[j] = 1 + min(prev[j], row[j - 1], prev[j - 1])  # @sua
    print(dp[n][m])  # @in-kq


main()
