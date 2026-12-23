# H8. Họp nhóm: mỗi câu hỏi cho k thành phố; tính tổng khoảng cách của mọi cặp trong k thành phố đó (cây n đỉnh).
# Cây ảo: chỉ giữ các đỉnh khoá và LCA của các cặp kề nhau theo tin, tối đa 2k − 1 đỉnh.
# Sắp các đỉnh theo tin: cha trên cây ảo của nodes[i] là LCA(nodes[i−1], nodes[i]); cạnh ảo dài dep[v] − dep[cha].
# Một cạnh ảo có c đỉnh khoá phía dưới được c · (k − c) cặp đi qua: cộng độ dài × c × (k − c).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("HOPNHOM.INP"):
        sys.stdin = open("HOPNHOM.INP", "r")
        sys.stdout = open("HOPNHOM.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    adj = [[] for _ in range(n + 1)]
    pos = 2
    for _ in range(n - 1):
        u, v = data[pos], data[pos + 1]
        pos += 2
        adj[u].append(v)
        adj[v].append(u)
    # DFS không đệ quy: dãy Euler, tin = vị trí gặp đầu tiên
    tin = [0] * (n + 1)
    dep = [0] * (n + 1)
    par = [0] * (n + 1)
    it = [0] * (n + 1)
    tour = [1]
    st = [1]
    while st:
        u = st[-1]
        if it[u] < len(adj[u]):
            v = adj[u][it[u]]
            it[u] += 1
            if v == par[u]:
                continue
            par[v] = u
            dep[v] = dep[u] + 1
            tin[v] = len(tour)
            tour.append(v)
            st.append(v)
        else:
            st.pop()
            if st:
                tour.append(st[-1])
    # bảng thưa trên khoá dep * N + đỉnh (min khoá = đỉnh nông nhất)
    N = n + 1
    m = len(tour)
    sp = [[dep[x] * N + x for x in tour]]
    k = 1
    while (1 << k) <= m:
        prev = sp[-1]
        sp.append(list(map(min, prev[:m - (1 << k) + 1], prev[1 << (k - 1):])))
        k += 1

    def lca(u, v):
        l, r = tin[u], tin[v]
        if l > r:
            l, r = r, l
        j = (r - l + 1).bit_length() - 1
        row = sp[j]
        return min(row[l], row[r - (1 << j) + 1]) % N

    tkey = tin.__getitem__
    isKey = [0] * (n + 1)
    cnt = [0] * (n + 1)
    vpar = [0] * (n + 1)
    out = []
    for _ in range(q):
        k = data[pos]
        keys = data[pos + 1:pos + 1 + k]
        pos += 1 + k
        keys.sort(key=tkey)  # @sx
        nodes = keys + [lca(keys[i], keys[i + 1]) for i in range(k - 1)]  # @lca
        nodes = sorted(set(nodes), key=tkey)
        for i in range(1, len(nodes)):
            vpar[nodes[i]] = lca(nodes[i - 1], nodes[i])  # @cha
        for x in keys:
            isKey[x] = 1
        ans = 0
        for i in range(len(nodes) - 1, -1, -1):  # tin giảm dần: con trước cha
            v = nodes[i]
            cnt[v] += isKey[v]
            if i > 0:
                c = cnt[v]
                ans += (dep[v] - dep[vpar[v]]) * c * (k - c)  # @dem
                cnt[vpar[v]] += c
        for v in nodes:  # dọn cho câu sau: chỉ O(k)
            isKey[v] = 0
            cnt[v] = 0
        out.append(ans)  # @in
    print("\n".join(map(str, out)))


main()
