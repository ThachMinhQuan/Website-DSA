# Vét cạn THIDUA: mỗi câu hỏi duyệt lại cả cây con bằng BFS từ v (không đi ngược lên cha).
import sys
from collections import deque

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
a = [0] + data[2:2 + n]
adj = [[] for _ in range(n + 1)]
pos = 2 + n
for _ in range(n - 1):
    u, v = data[pos], data[pos + 1]
    pos += 2
    adj[u].append(v)
    adj[v].append(u)
par = [0] * (n + 1)
seen = [False] * (n + 1)
dq = deque([1])
seen[1] = True
while dq:
    u = dq.popleft()
    for v in adj[u]:
        if not seen[v]:
            seen[v] = True
            par[v] = u
            dq.append(v)
out = []
for _ in range(q):
    t = data[pos]
    if t == 1:
        a[data[pos + 1]] += data[pos + 2]
        pos += 3
    else:
        v = data[pos + 1]
        pos += 2
        s = 0
        stack = [v]
        while stack:
            x = stack.pop()
            s += a[x]
            for y in adj[x]:
                if y != par[x]:
                    stack.append(y)
        out.append(s)
print("\n".join(map(str, out)))
