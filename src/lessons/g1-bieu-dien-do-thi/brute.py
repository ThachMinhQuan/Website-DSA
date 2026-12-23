# Vét cạn: ma trận kề.
import sys

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
mat = [[0] * (n + 1) for _ in range(n + 1)]
for k in range(q):
    t, u, v = data[2 + 3 * k:5 + 3 * k]
    mat[u][v] = mat[v][u] = 1 if t == 1 else 0
for u in range(1, n + 1):
    nb = [v for v in range(1, n + 1) if mat[u][v]]
    print(" ".join(map(str, [len(nb)] + nb)))
