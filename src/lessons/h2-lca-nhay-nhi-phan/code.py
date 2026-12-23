# H2. Họ hàng: tìm tổ tiên chung gần nhất (LCA) của hai người trong cây gia phả, bằng nhảy nhị phân.
# up[k][v] = tổ tiên cách v đúng 2^k bậc (gốc nhảy lên chính nó). up[k][v] = up[k-1][ up[k-1][v] ].
# Hỏi (u, v): nâng đỉnh sâu hơn lên cùng độ sâu (tách hiệu độ sâu thành tổng lũy thừa 2),
# rồi nhảy cả hai với bước giảm dần, chỉ nhảy khi hai đích còn khác nhau. Cuối cùng cha của u là LCA.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("HOHANG.INP"):
        sys.stdin = open("HOHANG.INP", "r")
        sys.stdout = open("HOHANG.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    LOG = 1
    while (1 << LOG) < n:
        LOG += 1
    par = [0, 1] + data[2:n + 1]
    par[1] = 1  # @goc
    child = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        child[par[v]].append(v)
    # độ sâu theo thứ tự BFS từ gốc
    depth = [0] * (n + 1)
    order = [1]
    for u in order:
        for c in child[u]:
            depth[c] = depth[u] + 1
            order.append(c)
    up = [par]
    for k in range(1, LOG):
        prev = up[-1]
        up.append([prev[prev[v]] for v in range(n + 1)])  # @lap
    out = []
    pos = n + 1
    for _ in range(q):
        u, v = data[pos], data[pos + 1]
        pos += 2
        if depth[u] < depth[v]:  # @hoi
            u, v = v, u
        diff = depth[u] - depth[v]
        k = 0
        while diff:
            if diff & 1:
                u = up[k][u]  # @nang
            diff >>= 1
            k += 1
        if u != v:
            for k in range(LOG - 1, -1, -1):
                row = up[k]
                if row[u] != row[v]:  # @so
                    u = row[u]  # @nhay
                    v = row[v]
            u = par[u]  # @cha
        out.append(u)  # @in
    print("\n".join(map(str, out)))


main()
