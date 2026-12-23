# Vét cạn THUPHI: Bellman-Ford, giãn mọi cạnh n lần.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m, s = data[0], data[1], data[2]
edges = [(data[3 + 3 * i], data[4 + 3 * i], data[5 + 3 * i]) for i in range(m)]
INF = 10**9
dist = [INF] * (n + 1)
dist[s] = 0
for _ in range(n):
    for u, v, w in edges:
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
        if dist[v] + w < dist[u]:
            dist[u] = dist[v] + w
print(" ".join(str(-1 if d == INF else d) for d in dist[1:]))
