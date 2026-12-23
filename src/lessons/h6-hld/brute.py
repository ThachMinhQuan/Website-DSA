# Vét cạn TUANTRA: mỗi câu hỏi tìm đường u–v bằng cách đi lên theo cha (gốc 1) và lấy max.
import sys

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
a = [0] + data[2:2 + n]
adj = [[] for _ in range(n + 1)]
p = 2 + n
for _ in range(n - 1):
    u, v = data[p], data[p + 1]
    p += 2
    adj[u].append(v)
    adj[v].append(u)
par = [0] * (n + 1)
dep = [0] * (n + 1)
order = [1]
for u in order:
    for v in adj[u]:
        if v != par[u]:
            par[v] = u
            dep[v] = dep[u] + 1
            order.append(v)
out = []
for _ in range(q):
    t, u, v = data[p], data[p + 1], data[p + 2]
    p += 3
    if t == 1:
        a[u] = v
        continue
    res = max(a[u], a[v])
    while u != v:
        if dep[u] < dep[v]:
            u, v = v, u
        u = par[u]
        res = max(res, a[u])
    out.append(res)
print("\n".join(map(str, out)))
