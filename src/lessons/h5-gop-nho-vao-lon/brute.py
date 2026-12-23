# Vét cạn SACMAU: với mỗi đỉnh, duyệt cả cây con (gốc 1) và gom màu vào một tập.
import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
col = [0] + data[1:n + 1]
adj = [[] for _ in range(n + 1)]
pos = n + 1
for _ in range(n - 1):
    u, v = data[pos], data[pos + 1]
    pos += 2
    adj[u].append(v)
    adj[v].append(u)
par = [0] * (n + 1)
order = [1]
for u in order:
    for v in adj[u]:
        if v != par[u]:
            par[v] = u
            order.append(v)
ans = []
for v in range(1, n + 1):
    seen = set()
    st = [v]
    while st:
        x = st.pop()
        seen.add(col[x])
        for y in adj[x]:
            if y != par[x]:
                st.append(y)
    ans.append(len(seen))
print(" ".join(map(str, ans)))
