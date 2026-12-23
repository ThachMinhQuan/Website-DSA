# E16. Với mỗi đỉnh v của cây, tính tổng khoảng cách (số cạnh) từ v tới mọi đỉnh khác.
# Lượt lên: sz[v], sub[v] = tổng khoảng cách từ v tới các đỉnh trong cây con của v (gốc 1).
# Lượt xuống: dời gốc từ cha p sang con v, sz[v] đỉnh lại gần 1, n - sz[v] đỉnh xa thêm 1.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("DOIGOC.INP"):
        sys.stdin = open("DOIGOC.INP", "r")
        sys.stdout = open("DOIGOC.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    adj = [[] for _ in range(n + 1)]
    for k in range(n - 1):
        u, v = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        adj[u].append(v)
        adj[v].append(u)
    order = [1]
    par = [0] * (n + 1)
    for u in order:
        for v in adj[u]:
            if v != par[u]:
                par[v] = u
                order.append(v)
    sz = [1] * (n + 1)
    sub = [0] * (n + 1)
    for i in range(n - 1, 0, -1):
        v = order[i]
        p = par[v]
        sz[p] += sz[v]
        sub[p] += sub[v] + sz[v]  # @len
    ans = [0] * (n + 1)
    ans[1] = sub[1]  # @goc
    for i in range(1, n):
        v = order[i]
        ans[v] = ans[par[v]] - sz[v] + (n - sz[v])  # @xuong
    print(" ".join(map(str, ans[1:])))  # @in-kq


main()
