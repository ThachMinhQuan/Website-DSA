# Vét cạn: QHĐ O(n*k), lấy max trực tiếp trên cửa sổ.
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2 : 2 + n]]
dp = [0] * n
dp[0] = a[0]
for i in range(1, n):
    dp[i] = a[i] + max(dp[max(0, i - k) : i])
print(dp[n - 1])
