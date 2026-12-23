# Vét cạn: QHĐ O(n^2) với vòng lặp j.
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1 : n + 1]]
dp = [0] * n
for i in range(n):
    dp[i] = a[i] + max([dp[j] for j in range(i) if a[j] < a[i]], default=0)
print(max(dp))
