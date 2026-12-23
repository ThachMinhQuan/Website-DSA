# Vét cạn CAPDEN: BFS từ mọi đỉnh, đếm cặp (u < v) có khoảng cách đúng K.
import sys
from collections import deque

data = list(map(int, sys.stdin.read().split()))
n, K = data[0], data[1]
adj = [[] for _ in range(n + 1)]
for i in range(n - 1):
    u, v = data[2 + 2 * i], data[3 + 2 * i]
    adj[u].append(v)
    adj[v].append(u)
ans = 0
for s in range(1, n + 1):
    d = [-1] * (n + 1)
    d[s] = 0
    dq = deque([s])
    while dq:
        x = dq.popleft()
        for y in adj[x]:
            if d[y] < 0:
                d[y] = d[x] + 1
                dq.append(y)
    ans += sum(1 for v in range(s + 1, n + 1) if d[v] == K)
print(ans)
