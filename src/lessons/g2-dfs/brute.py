# Vét cạn: DFS đệ quy kinh điển (chỉ chạy với dữ liệu nhỏ).
import sys

sys.setrecursionlimit(10000)
data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
adj = [[] for _ in range(n + 1)]
for i in range(m):
    adj[data[2 + 2 * i]].append(data[3 + 2 * i])
for a in adj:
    a.sort()
tin = [0] * (n + 1)
tout = [0] * (n + 1)
timer = 0
cnt = [0, 0, 0, 0]


def dfs(u):
    global timer
    timer += 1
    tin[u] = timer
    for v in adj[u]:
        if not tin[v]:
            cnt[0] += 1
            dfs(v)
        elif not tout[v]:
            cnt[1] += 1
        elif tin[v] > tin[u]:
            cnt[2] += 1
        else:
            cnt[3] += 1
    timer += 1
    tout[u] = timer


for s in range(1, n + 1):
    if not tin[s]:
        dfs(s)
for u in range(1, n + 1):
    print(tin[u], tout[u])
print(*cnt)
