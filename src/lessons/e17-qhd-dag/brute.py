# Vét cạn: liệt kê mọi đường đi từ 1 tới n (DAG nhỏ).
import sys

data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
adj = [[] for _ in range(n + 1)]
for k in range(m):
    u, v, w = int(data[2 + 3 * k]), int(data[3 + 3 * k]), int(data[4 + 3 * k])
    adj[u].append((v, w))
lengths = []


def go(u, d):
    if u == n:
        lengths.append(d)
    for v, w in adj[u]:
        go(v, d + w)


go(1, 0)
if not lengths:
    print(-1)
else:
    best = max(lengths)
    print(best, lengths.count(best) % 1000000007)
