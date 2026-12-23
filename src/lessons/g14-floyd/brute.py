# Vét cạn DULICH: Bellman-Ford từ đỉnh xuất phát của mỗi truy vấn.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
edges = [(data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]) for i in range(m)]
p = 2 + 3 * m
q = data[p]
INF = float("inf")
for t in range(q):
    s, goal = data[p + 1 + 2 * t], data[p + 2 + 2 * t]
    dist = [INF] * (n + 1)
    dist[s] = 0
    for _ in range(n):
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    print(-1 if dist[goal] == INF else dist[goal])
