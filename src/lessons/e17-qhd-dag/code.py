# E17. Đồ thị có hướng không chu trình (DAG), cạnh có trọng số. Tìm độ dài đường đi DÀI nhất từ 1 tới n
# và số đường đạt độ dài đó (mod 1e9 + 7). Không tới được thì in -1.
# Xét đỉnh theo thứ tự tô pô (Kahn): khi tới u, mọi đường vào u đã được tính xong.
import os
import sys
from collections import deque

MOD = 1000000007


def main():
    # @file-io-begin
    if os.path.exists("DAG.INP"):
        sys.stdin = open("DAG.INP", "r")
        sys.stdout = open("DAG.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    adj = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)
    for k in range(m):
        u, v, w = int(data[2 + 3 * k]), int(data[3 + 3 * k]), int(data[4 + 3 * k])
        adj[u].append((v, w))
        indeg[v] += 1
    NONE = None  # chưa có đường từ 1 tới đỉnh này
    dist = [NONE] * (n + 1)
    cnt = [0] * (n + 1)
    dist[1] = 0
    cnt[1] = 1
    q = deque(v for v in range(1, n + 1) if indeg[v] == 0)
    while q:
        u = q.popleft()  # @topo
        du = dist[u]
        for v, w in adj[u]:
            if du is not None:
                if dist[v] is None or du + w > dist[v]:
                    dist[v] = du + w
                    cnt[v] = cnt[u]  # @tot-hon
                elif du + w == dist[v]:
                    cnt[v] = (cnt[v] + cnt[u]) % MOD  # @bang
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)  # @xet-canh
    if dist[n] is None:
        print(-1)
    else:
        print(dist[n], cnt[n])  # @in-kq


main()
