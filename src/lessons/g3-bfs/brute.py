# Vét cạn: Bellman-Ford kiểu lặp để tính khoảng cách, rồi đếm đường theo thứ tự khoảng cách.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m, s = data[0], data[1], data[2]
edges = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
INF = 10**9
dist = [INF] * (n + 1)
dist[s] = 0
for _ in range(n):
    for u, v in edges:
        dist[v] = min(dist[v], dist[u] + 1)
        dist[u] = min(dist[u], dist[v] + 1)
cnt = [0] * (n + 1)
cnt[s] = 1
for d in range(1, n + 1):
    for u, v in edges:
        for a, b in ((u, v), (v, u)):
            if dist[a] == d - 1 and dist[b] == d:
                cnt[b] += cnt[a]
for v in range(1, n + 1):
    print(-1 if dist[v] == INF else dist[v], cnt[v] % (10**9 + 7))
