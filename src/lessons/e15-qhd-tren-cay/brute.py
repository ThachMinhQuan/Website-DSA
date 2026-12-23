# Vét cạn: mọi tập đỉnh, bỏ tập có hai đỉnh kề nhau.
import sys

data = sys.stdin.read().split()
n = int(data[0])
w = [int(x) for x in data[1 : n + 1]]
edges = [(int(data[n + 1 + 2 * k]) - 1, int(data[n + 2 + 2 * k]) - 1) for k in range(n - 1)]
best = 0
for mask in range(1 << n):
    if any(mask >> u & 1 and mask >> v & 1 for u, v in edges):
        continue
    best = max(best, sum(w[i] for i in range(n) if mask >> i & 1))
print(best)
