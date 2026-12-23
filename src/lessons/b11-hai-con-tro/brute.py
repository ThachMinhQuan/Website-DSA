# Đối chiếu cho CUASO: thử mọi đoạn [l, r].
import sys

data = sys.stdin.read().split()
n, S = int(data[0]), int(data[1])
a = list(map(int, data[2:2 + n]))
best = count = 0
for l in range(n):
    s = 0
    for r in range(l, n):
        s += a[r]
        if s <= S:
            count += 1
            best = max(best, r - l + 1)
print(best)
print(count)
