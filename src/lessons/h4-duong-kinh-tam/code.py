# H4. Xây trạm: đường kính, tâm và trọng tâm của cây.
# Đường kính: BFS từ đỉnh bất kỳ tới đỉnh xa nhất a; BFS từ a tới đỉnh xa nhất b; đường a–b dài nhất.
# Tâm (giảm khoảng cách xa nhất): một hoặc hai đỉnh giữa đường kính.
# Trọng tâm (gỡ ra thì mảnh lớn nhất nhỏ nhất, luôn ≤ n/2): tính cỡ cây con, xét mảnh trên cha là n − sz[v].
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("XAYTRAM.INP"):
        sys.stdin = open("XAYTRAM.INP", "r")
        sys.stdout = open("XAYTRAM.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = data[1 + 2 * i], data[2 + 2 * i]
        adj[u].append(v)
        adj[v].append(u)

    def bfs(s):
        # trả về thứ tự thăm, dist, par
        dist = [-1] * (n + 1)
        par = [0] * (n + 1)
        dist[s] = 0
        order = [s]
        for u in order:
            du = dist[u] + 1
            for v in adj[u]:
                if dist[v] < 0:
                    dist[v] = du
                    par[v] = u
                    order.append(v)
        return order, dist, par

    order, dist, par = bfs(1)
    a = order[-1]  # @xa1
    order, dist, par = bfs(a)
    b = order[-1]  # @xa2
    D = dist[b]
    path = []  # đường từ b về a
    v = b
    while v != a:
        path.append(v)
        v = par[v]
    path.append(a)  # @duong
    centers = [path[D // 2]]
    if D % 2 == 1:
        centers.append(path[D // 2 + 1])
    centers.sort()  # @tam
    # cỡ cây con khi gốc là 1: duyệt thứ tự BFS ngược (con trước cha)
    order, dist, par = bfs(1)
    sz = [1] * (n + 1)
    big = [0] * (n + 1)  # big[v] = cây con lớn nhất của v
    for i in range(n - 1, 0, -1):
        v = order[i]
        p = par[v]
        sz[p] += sz[v]  # @sz
        if sz[v] > big[p]:
            big[p] = sz[v]
    cents = [v for v in range(1, n + 1) if max(big[v], n - sz[v]) * 2 <= n]  # @trong
    print(D)  # @in
    print(" ".join(map(str, centers)))
    print(" ".join(map(str, cents)))


main()
