# Vét cạn HOPNHOM: BFS từ mỗi đỉnh khoá, cộng khoảng cách tới các đỉnh khoá đứng sau.
import sys
from collections import deque

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
adj = [[] for _ in range(n + 1)]
pos = 2
for _ in range(n - 1):
    u, v = data[pos], data[pos + 1]
    pos += 2
    adj[u].append(v)
    adj[v].append(u)
out = []
for _ in range(q):
    k = data[pos]
    keys = data[pos + 1:pos + 1 + k]
    pos += 1 + k
    ans = 0
    for i in range(k):
        d = [-1] * (n + 1)
        d[keys[i]] = 0
        dq = deque([keys[i]])
        while dq:
            x = dq.popleft()
            for y in adj[x]:
                if d[y] < 0:
                    d[y] = d[x] + 1
                    dq.append(y)
        ans += sum(d[keys[j]] for j in range(i + 1, k))
    out.append(ans)
print("\n".join(map(str, out)))
