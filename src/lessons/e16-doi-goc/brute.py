# Vét cạn: BFS từ từng đỉnh.
import sys
from collections import deque

data = sys.stdin.read().split()
n = int(data[0])
adj = [[] for _ in range(n + 1)]
for k in range(n - 1):
    u, v = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    adj[u].append(v)
    adj[v].append(u)
res = []
for s in range(1, n + 1):
    dist = [-1] * (n + 1)
    dist[s] = 0
    q = deque([s])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if dist[v] < 0:
                dist[v] = dist[u] + 1
                q.append(v)
    res.append(sum(dist[1:]))
print(*res)
