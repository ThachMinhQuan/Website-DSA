# Vét cạn: QHĐ O(n^2).
import sys

data = sys.stdin.read().split()
n, C = int(data[0]), int(data[1])
P = [0] * (n + 1)
for i in range(1, n + 1):
    P[i] = P[i - 1] + int(data[1 + i])
dp = [0] * (n + 1)
for i in range(1, n + 1):
    dp[i] = min(dp[j] + (P[i] - P[j]) ** 2 + C for j in range(i))
print(dp[n])
