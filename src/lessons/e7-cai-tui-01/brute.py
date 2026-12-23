# Vét cạn cho TUI: thử mọi tập con (n nhỏ), in giá trị lớn nhất và một tập đạt giá trị đó.
import sys

data = sys.stdin.read().split()
n, W = int(data[0]), int(data[1])
w = [int(data[2 + 2 * i]) for i in range(n)]
v = [int(data[3 + 2 * i]) for i in range(n)]
best, best_set = 0, []
for mask in range(1 << n):
    tw = sum(w[i] for i in range(n) if mask >> i & 1)
    if tw > W:
        continue
    tv = sum(v[i] for i in range(n) if mask >> i & 1)
    if tv > best:
        best, best_set = tv, [i + 1 for i in range(n) if mask >> i & 1]
print(best)
print(" ".join(map(str, [len(best_set)] + best_set)))
