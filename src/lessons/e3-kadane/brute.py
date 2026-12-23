# Vét cạn O(n^2): thử mọi đoạn [l, r].
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1 : 1 + n]]
best, bl, br = None, 0, 0
for l in range(n):
    s = 0
    for r in range(l, n):
        s += a[r]
        if best is None or s > best:
            best, bl, br = s, l, r
print(best)
print(bl + 1, br + 1)
