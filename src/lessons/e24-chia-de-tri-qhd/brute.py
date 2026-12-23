# Vét cạn: QHĐ O(k * n^2).
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
P = [0] * (n + 1)
for i in range(1, n + 1):
    P[i] = P[i - 1] + int(data[1 + i])
INF = float("inf")
dp = [0] + [INF] * n
for t in range(1, k + 1):
    nd = [INF] * (n + 1)
    for i in range(t, n + 1):
        nd[i] = min(dp[j] + (i - j) * (P[i] - P[j]) for j in range(t - 1, i))
    dp = nd
print(dp[n])
