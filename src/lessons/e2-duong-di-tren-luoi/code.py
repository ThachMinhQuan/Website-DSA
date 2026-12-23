# E2. Đường đi trên lưới: chỉ đi sang phải (R) hoặc xuống (D), tổng lớn nhất và truy vết đường đi
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("LUOI.INP"):
        sys.stdin = open("LUOI.INP", "r")
        sys.stdout = open("LUOI.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    m, n = int(data[0]), int(data[1])
    a = [[int(data[2 + i * n + j]) for j in range(n)] for i in range(m)]

    NEG = float("-inf")  # "không có ô này"
    dp = [[0] * n for _ in range(m)]
    dp[0][0] = a[0][0]  # @co-so
    for i in range(m):
        for j in range(n):
            if i == 0 and j == 0:
                continue
            top = dp[i - 1][j] if i > 0 else NEG
            left = dp[i][j - 1] if j > 0 else NEG
            dp[i][j] = a[i][j] + max(top, left)  # @tinh

    # Truy vết từ ô cuối về ô đầu
    path = []
    i, j = m - 1, n - 1
    while i > 0 or j > 0:  # @truy-vet
        if j == 0 or (i > 0 and dp[i - 1][j] >= dp[i][j - 1]):
            path.append("D")
            i -= 1
        else:
            path.append("R")
            j -= 1
    print(dp[m - 1][n - 1])
    print("".join(reversed(path)))  # @in-kq


main()
