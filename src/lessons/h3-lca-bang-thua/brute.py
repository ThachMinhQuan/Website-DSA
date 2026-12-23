# Vét cạn ONGNUOC: mỗi câu hỏi BFS từ u, đọc khoảng cách tới v.
import sys
from collections import deque

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
adj = [[] for _ in range(n + 1)]
pos = 2
for _ in range(n - 1):
    u, v, w = data[pos], data[pos + 1], data[pos + 2]
    pos += 3
    adj[u].append((v, w))
    adj[v].append((u, w))
out = []
for _ in range(q):
    u, v = data[pos], data[pos + 1]
    pos += 2
    d = [-1] * (n + 1)
    d[u] = 0
    dq = deque([u])
    while dq:
        x = dq.popleft()
        for y, w in adj[x]:
            if d[y] < 0:
                d[y] = d[x] + w
                dq.append(y)
    out.append(d[v])
print("\n".join(map(str, out)))
