# Vét cạn VEXE: Bellman-Ford trên trạng thái (k, v): lặp nới lỏng tới khi không còn thay đổi.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m, K = data[0], data[1], data[2]
edges = []
for i in range(m):
    u, v, w = data[3 + 3 * i], data[4 + 3 * i], data[5 + 3 * i]
    edges.append((u, v, w))
    edges.append((v, u, w))
INF = float("inf")
d = [[INF] * (n + 1) for _ in range(K + 1)]
d[0][1] = 0
changed = True
while changed:
    changed = False
    for k in range(K + 1):
        for u, v, w in edges:
            if d[k][u] == INF:
                continue
            if d[k][u] + w < d[k][v]:
                d[k][v] = d[k][u] + w
                changed = True
            if k < K and d[k][u] < d[k + 1][v]:
                d[k + 1][v] = d[k][u]
                changed = True
best = min(d[k][n] for k in range(K + 1))
print(-1 if best == INF else best)
