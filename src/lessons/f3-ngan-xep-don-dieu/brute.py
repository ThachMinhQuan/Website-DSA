# Vét cạn: mọi đoạn [l, r], chiều cao là min trên đoạn. O(n^2).
import sys

data = sys.stdin.read().split()
n = int(data[0])
h = [int(x) for x in data[1 : n + 1]]
best = 0
for l in range(n):
    m = h[l]
    for r in range(l, n):
        m = min(m, h[r])
        best = max(best, m * (r - l + 1))
print(best)
