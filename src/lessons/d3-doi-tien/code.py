# D3. Đổi tiền: tham lam "lấy đồng lớn nhất trước" so với quy hoạch động (luôn đúng)
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("DOITIEN.INP"):
        sys.stdin = open("DOITIEN.INP", "r")
        sys.stdout = open("DOITIEN.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    k, S = int(data[0]), int(data[1])
    coins = sorted(map(int, data[2 : 2 + k]), reverse=True)  # mệnh giá giảm dần

    # 1) Tham lam: lấy càng nhiều đồng lớn nhất càng tốt
    rest, greedy = S, 0
    for c in coins:
        greedy += rest // c
        rest %= c  # @tham-lam
    if rest:
        greedy = -1  # còn dư mà không đồng nào vừa

    # 2) Quy hoạch động: dp[v] = số đồng ít nhất để được đúng v
    INF = float("inf")
    dp = [0] + [INF] * S
    for v in range(1, S + 1):
        dp[v] = min((dp[v - c] for c in coins if c <= v), default=INF) + 1  # @qhd
    print(greedy)
    print(-1 if dp[S] == INF else dp[S])  # @in-kq


main()
