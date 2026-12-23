# E10. Gộp đá: n đống xếp hàng, mỗi lần gộp hai đống kề nhau, chi phí bằng tổng số đá hai đống.
# dp[l][r] = chi phí nhỏ nhất gộp đoạn l..r thành một đống. Điền theo độ dài đoạn tăng dần.
import os
import sys
from operator import add


def main():
    # @file-io-begin
    if os.path.exists("GOPDA.INP"):
        sys.stdin = open("GOPDA.INP", "r")
        sys.stdout = open("GOPDA.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    n = int(data[0])
    pre = [0] * (n + 1)  # pre[i] = a_1 + ... + a_i
    for i in range(1, n + 1):
        pre[i] = pre[i - 1] + int(data[i])
    dp = [[0] * (n + 2) for _ in range(n + 2)]  # dp[l][k]
    col = [[0] * (n + 2) for _ in range(n + 2)]  # col[r][k] = dp[k][r], để lấy cả cột bằng lát cắt
    for length in range(2, n + 1):
        for l in range(1, n - length + 2):
            r = l + length - 1
            # lần gộp cuối ghép (l..k) với (k+1..r): min của dp[l][k] + dp[k+1][r], k = l..r-1
            best = min(map(add, dp[l][l:r], col[r][l + 1 : r + 1]))  # @cat
            dp[l][r] = col[r][l] = best + pre[r] - pre[l - 1]  # @cong
    print(dp[1][n])  # @in-kq


main()
