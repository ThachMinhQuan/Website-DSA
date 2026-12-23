# G3. Tin đồn lan: BFS từ s, khoảng cách ngắn nhất và số đường đi ngắn nhất tới mọi đỉnh.
# BFS lấy đỉnh theo thứ tự khoảng cách không giảm (hàng đợi chứa lớp d rồi mới tới lớp d + 1),
# nên khi lấy u ra, cnt[u] đã đủ: mọi đường ngắn nhất tới u đều đi qua một đỉnh lớp trước.
import os
import sys
from collections import deque

MOD = 10**9 + 7


def main():
    # @file-io-begin
    if os.path.exists("TINDON.INP"):
        sys.stdin = open("TINDON.INP", "r")
        sys.stdout = open("TINDON.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, s = data[0], data[1], data[2]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = data[3 + 2 * i], data[4 + 2 * i]
        adj[u].append(v)
        adj[v].append(u)
    dist = [-1] * (n + 1)
    cnt = [0] * (n + 1)
    dist[s] = 0  # @khoi-tao
    cnt[s] = 1
    q = deque([s])
    while q:
        u = q.popleft()  # @lay
        du = dist[u] + 1
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = du  # @moi
                cnt[v] = cnt[u]
                q.append(v)
            elif dist[v] == du:
                cnt[v] = (cnt[v] + cnt[u]) % MOD  # @them-cach
    print("\n".join(f"{dist[v]} {cnt[v]}" for v in range(1, n + 1)))  # @in


main()
