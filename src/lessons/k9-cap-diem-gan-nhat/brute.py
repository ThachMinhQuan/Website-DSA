# Đối chiếu TRAMPHAT: xét mọi cặp, O(n²).
import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
p = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
best = min((p[i][0] - p[j][0]) ** 2 + (p[i][1] - p[j][1]) ** 2 for i in range(n) for j in range(i + 1, n))
print(best)
