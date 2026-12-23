# Vét cạn DOIDIEM: Floyd-Warshall. Đỉnh v là -INF khi có k với s tới được k, d[k][k] < 0 và k tới được v.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m, s = data[0], data[1], data[2]
INF = float("inf")
d = [[INF] * (n + 1) for _ in range(n + 1)]
reach = [[i == j for j in range(n + 1)] for i in range(n + 1)]
for i in range(1, n + 1):
    d[i][i] = 0
for i in range(m):
    u, v, w = data[3 + 3 * i], data[4 + 3 * i], data[5 + 3 * i]
    d[u][v] = min(d[u][v], w)
    reach[u][v] = True
for k in range(1, n + 1):
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            if d[i][k] + d[k][j] < d[i][j]:
                d[i][j] = d[i][k] + d[k][j]
            if reach[i][k] and reach[k][j]:
                reach[i][j] = True
out = []
for v in range(1, n + 1):
    if any(reach[s][k] and d[k][k] < 0 and reach[k][v] for k in range(1, n + 1)):
        out.append("-INF")
    elif not reach[s][v]:
        out.append("INF")
    else:
        out.append(str(d[s][v]))
print(" ".join(out))
