# Đối chiếu CHOHANG bằng cách khác hẳn: "khử chu trình âm".
# 1) Đẩy luồng bất kỳ (DFS, không quan tâm cước) tới khi được min(K, luồng cực đại).
# 2) Lặp: tìm chu trình cước âm trên đồ thị dư bằng Bellman-Ford; đẩy quanh nó. Hết chu trình âm thì cước nhỏ nhất.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m, K = data[0], data[1], data[2]
to, cap, cost = [], [], []
adj = [[] for _ in range(n + 1)]
for i in range(m):
    u, v, c, w = data[3 + 4 * i: 7 + 4 * i]
    adj[u].append(len(to)); to.append(v); cap.append(c); cost.append(w)
    adj[v].append(len(to)); to.append(u); cap.append(0); cost.append(-w)
src = [0] * len(to)
for e in range(len(to)):
    src[e] = to[e ^ 1]

flow = 0
while flow < K:  # đẩy từng đường bất kỳ tìm bằng DFS
    pe = [-1] * (n + 1)
    pe[1] = -2
    st = [1]
    while st:
        u = st.pop()
        for e in adj[u]:
            if cap[e] > 0 and pe[to[e]] == -1:
                pe[to[e]] = e
                st.append(to[e])
    if pe[n] == -1 or n == 1:
        break
    f = K - flow
    v = n
    while v != 1:
        f = min(f, cap[pe[v]])
        v = src[pe[v]]
    v = n
    while v != 1:
        cap[pe[v]] -= f
        cap[pe[v] ^ 1] += f
        v = src[pe[v]]
    flow += f

while True:  # khử chu trình âm
    dist = [0] * (n + 1)
    pred = [-1] * (n + 1)
    last = -1
    for _ in range(n):
        last = -1
        for e in range(len(to)):
            if cap[e] > 0 and dist[src[e]] + cost[e] < dist[to[e]]:
                dist[to[e]] = dist[src[e]] + cost[e]
                pred[to[e]] = e
                last = to[e]
    if last == -1:
        break
    x = last
    for _ in range(n):
        x = src[pred[x]]
    cyc = []
    y = x
    while True:
        cyc.append(pred[y])
        y = src[pred[y]]
        if y == x:
            break
    f = min(cap[e] for e in cyc)
    for e in cyc:
        cap[e] -= f
        cap[e ^ 1] += f
total = sum(cost[2 * i] * cap[2 * i + 1] for i in range(m))
print(flow, total)
