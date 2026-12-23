# E5. Dãy con chung dài nhất (LCS) của hai xâu, in độ dài và một dãy con chung dài nhất
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("LCS.INP"):
        sys.stdin = open("LCS.INP", "r")
        sys.stdout = open("LCS.OUT", "w")
    # @file-io-end
    s, t = sys.stdin.read().split()[:2]
    n, m = len(s), len(t)
    # dp[i][j] = LCS của s[:i] và t[:j]
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        prev, row, si = dp[i - 1], dp[i], s[i - 1]
        for j in range(1, m + 1):
            if si == t[j - 1]:
                row[j] = prev[j - 1] + 1  # @khop
            else:
                row[j] = prev[j] if prev[j] >= row[j - 1] else row[j - 1]  # @khong-khop

    res = []
    i, j = n, m
    while i > 0 and j > 0:  # @truy-vet
        if s[i - 1] == t[j - 1]:
            res.append(s[i - 1])
            i -= 1
            j -= 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            i -= 1
        else:
            j -= 1
    print(dp[n][m])
    print("".join(reversed(res)))  # @in-kq


main()
