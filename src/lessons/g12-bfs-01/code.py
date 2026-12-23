# G12. Đường thu phí: BFS 0-1. Cạnh 0 đẩy vào đầu deque, cạnh 1 đẩy vào cuối.
# Deque luôn chỉ chứa hai mức khoảng cách d và d + 1 (phần đầu là d), nên lấy ra theo thứ tự tăng như Dijkstra.
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("THUPHI.INP"):
        sys.stdin = open("THUPHI.INP", "r")
        sys.stdout = open("THUPHI.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, s = data[0], data[1], data[2]
    adj = [[] for _ in range(n + 1)]  # (đỉnh kề, phí 0 hoặc 1)
    for i in range(m):
        u, v, w = data[3 + 3 * i], data[4 + 3 * i], data[5 + 3 * i]
        adj[u].append((v, w))
        adj[v].append((u, w))
    INF = float("inf")
    dist = [INF] * (n + 1)
    dist[s] = 0  # @goc
    dq = deque([s])
    while dq:
        u = dq.popleft()  # @lay
        du = dist[u]
        for v, w in adj[u]:
            if du + w < dist[v]:
                dist[v] = du + w  # @gian
                if w == 0:
                    dq.appendleft(v)  # @dau
                else:
                    dq.append(v)  # @cuoi
    print(" ".join(str(-1 if d == INF else d) for d in dist[1:]))  # @in


main()
