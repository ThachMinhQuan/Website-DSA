# Vét cạn XAYTRAM: BFS từ mọi đỉnh để có độ lệch tâm; gỡ từng đỉnh và đếm cỡ các mảnh.
import sys
from collections import deque

data = list(map(int, sys.stdin.read().split()))
n = data[0]
adj = [[] for _ in range(n + 1)]
for i in range(n - 1):
    u, v = data[1 + 2 * i], data[2 + 2 * i]
    adj[u].append(v)
    adj[v].append(u)


def bfs(s, banned=0):
    d = [-1] * (n + 1)
    d[s] = 0
    dq = deque([s])
    while dq:
        x = dq.popleft()
        for y in adj[x]:
            if d[y] < 0 and y != banned:
                d[y] = d[x] + 1
                dq.append(y)
    return d


ecc = [0] * (n + 1)
for s in range(1, n + 1):
    ecc[s] = max(bfs(s)[1:])
D = max(ecc[1:])
best = min(ecc[1:])
centers = [v for v in range(1, n + 1) if ecc[v] == best]
worst = [0] * (n + 1)
for v in range(1, n + 1):
    big = 0
    for w in adj[v]:
        d = bfs(w, v)
        big = max(big, sum(1 for x in d[1:] if x >= 0))
    worst[v] = big
m = min(worst[1:])
cents = [v for v in range(1, n + 1) if worst[v] == m]
print(D)
print(" ".join(map(str, centers)))
print(" ".join(map(str, cents)))
