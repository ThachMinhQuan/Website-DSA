# H3. Ống nước: khoảng cách giữa hai nút trong mạng ống dạng cây, mỗi câu hỏi O(1) nhờ LCA bằng bảng thưa.
# Dãy Euler: ghi đỉnh mỗi lần DFS đứng ở đó (lúc vào và mỗi lần quay về từ một con), dài 2n − 1.
# Giữa lần gặp đầu của u và của v, đỉnh nông nhất chính là LCA(u, v): bài toán thành min trên đoạn (RMQ).
# Khoảng cách = dist[u] + dist[v] − 2 · dist[LCA], với dist là tổng độ dài từ gốc.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("ONGNUOC.INP"):
        sys.stdin = open("ONGNUOC.INP", "r")
        sys.stdout = open("ONGNUOC.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    adj = [[] for _ in range(n + 1)]
    pos = 2
    for _ in range(n - 1):
        u, v, w = data[pos], data[pos + 1], data[pos + 2]
        pos += 3
        adj[u].append((v, w))
        adj[v].append((u, w))
    # DFS không đệ quy, ghi dãy Euler
    dep = [0] * (n + 1)
    par = [0] * (n + 1)
    first = [0] * (n + 1)
    it = [0] * (n + 1)
    dist = [0] * (n + 1)
    tour = [1]
    st = [1]
    while st:
        u = st[-1]
        if it[u] < len(adj[u]):
            v, w = adj[u][it[u]]
            it[u] += 1
            if v == par[u]:
                continue
            par[v] = u
            dep[v] = dep[u] + 1
            dist[v] = dist[u] + w
            first[v] = len(tour)
            tour.append(v)  # @vao
            st.append(v)
        else:
            st.pop()
            if st:
                tour.append(st[-1])  # @quay
    # bảng thưa trên khoá dep * N + đỉnh: min của khoá là đỉnh nông nhất (so sánh số nguyên cho nhanh)
    N = n + 1
    m = len(tour)
    sp = [[dep[x] * N + x for x in tour]]
    k = 1
    while (1 << k) <= m:
        prev = sp[-1]
        h = 1 << (k - 1)
        sp.append(list(map(min, prev[:m - (1 << k) + 1], prev[h:])))  # @bang
        k += 1
    out = []
    for _ in range(q):
        u, v = data[pos], data[pos + 1]
        pos += 2
        l, r = first[u], first[v]
        if l > r:
            l, r = r, l  # @hoi
        k = (r - l + 1).bit_length() - 1
        row = sp[k]
        lca = min(row[l], row[r - (1 << k) + 1]) % N  # @lay
        out.append(dist[u] + dist[v] - 2 * dist[lca])  # @in
    print("\n".join(map(str, out)))


main()
