# Vét cạn LICHHOC: thử mọi hoán vị theo thứ tự từ điển tăng dần, in hoán vị hợp lệ đầu tiên (n ≤ 7).
import itertools
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
edges = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
for p in itertools.permutations(range(1, n + 1)):
    pos = {v: i for i, v in enumerate(p)}
    if all(pos[u] < pos[v] for u, v in edges):
        print(" ".join(map(str, p)))
        break
else:
    print(-1)
