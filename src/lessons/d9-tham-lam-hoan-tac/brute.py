# Quy hoạch động kiểm tra: dp[j] = lợi nhuận lớn nhất khi đang giữ j cổ phiếu.
import sys

data = sys.stdin.read().split()
n = int(data[0])
p = [int(x) for x in data[1 : 1 + n]]
NEG = float("-inf")
dp = [0] + [NEG] * n
for x in p:
    nd = dp[:]  # không làm gì
    for j in range(n + 1):
        if dp[j] == NEG:
            continue
        if j + 1 <= n:
            nd[j + 1] = max(nd[j + 1], dp[j] - x)  # mua
        if j >= 1:
            nd[j - 1] = max(nd[j - 1], dp[j] + x)  # bán
    dp = nd
print(dp[0])
