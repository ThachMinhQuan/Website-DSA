# Vét cạn PHATBAO: quay lui thử mọi cách đi từ mọi đỉnh xuất phát, mỗi cạnh một lần (m nhỏ).
# Chỉ in YES / NO; check.py kiểm tra đường đi của lời giải.
import sys

sys.setrecursionlimit(10000)
data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
edges = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
adj = [[] for _ in range(n + 1)]
for i, (u, v) in enumerate(edges):
    adj[u].append((v, i))
    adj[v].append((u, i))
used = [False] * m


def go(u, left):
    if left == 0:
        return True
    for v, i in adj[u]:
        if not used[i]:
            used[i] = True
            if go(v, left - 1):
                return True
            used[i] = False
    return False


print("YES" if any(go(s, m) for s in range(1, n + 1)) else "NO")
