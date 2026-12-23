# Vét cạn cho DUONGDI: Bellman-Ford, n - 1 vòng giãn mọi cạnh (đúng với mọi trọng số không âm).
import sys

data = sys.stdin.read().split()
n, m, s = int(data[0]), int(data[1]), int(data[2])
edges = [(int(data[3 + 3 * i]), int(data[4 + 3 * i]), int(data[5 + 3 * i])) for i in range(m)]
INF = None
dist = [INF] * (n + 1)
dist[s] = 0
for _ in range(n - 1):
    for u, v, w in edges:
        if dist[u] is not None and (dist[v] is None or dist[u] + w < dist[v]):
            dist[v] = dist[u] + w
print(" ".join(str(-1 if d is None else d) for d in dist[1:]))
