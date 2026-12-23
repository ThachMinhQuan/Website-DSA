# G9. Mạng cáp: tìm đỉnh khớp và cầu bằng num/low trên cây DFS (Tarjan), không đệ quy.
# num[u] = thứ tự thăm; low[u] = num nhỏ nhất đi tới được từ cây con của u bằng tối đa một cạnh ngược.
# Cạnh cây p - u là cầu khi low[u] > num[p]; p (không phải gốc) là khớp khi có con u với low[u] >= num[p].
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("MANGCAP.INP"):
        sys.stdin = open("MANGCAP.INP", "r")
        sys.stdout = open("MANGCAP.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [[] for _ in range(n + 1)]  # (đỉnh kề, chỉ số cạnh)
    for i in range(m):
        u, v = data[2 + 2 * i], data[3 + 2 * i]
        adj[u].append((v, i))
        adj[v].append((u, i))
    num = [0] * (n + 1)
    low = [0] * (n + 1)
    it = [0] * (n + 1)
    pe = [-1] * (n + 1)
    child = [0] * (n + 1)
    cut = [False] * (n + 1)
    bridges = []
    timer = 0
    for s in range(1, n + 1):
        if num[s]:
            continue
        timer += 1
        num[s] = low[s] = timer  # @goc
        st = [s]
        while st:
            u = st[-1]
            if it[u] < len(adj[u]):
                v, eid = adj[u][it[u]]
                it[u] += 1
                if eid == pe[u]:
                    continue  # không đi ngược lại đúng cạnh vừa xuống
                if num[v]:
                    low[u] = min(low[u], num[v])  # @nguoc
                else:
                    pe[v] = eid
                    timer += 1
                    num[v] = low[v] = timer  # @cay
                    st.append(v)
                continue
            st.pop()
            if not st:
                break  # u là gốc: không có cha để cập nhật
            p = st[-1]
            low[p] = min(low[p], low[u])  # @cap-nhat
            child[p] += 1
            if low[u] > num[p]:
                bridges.append((min(p, u), max(p, u)))  # @cau
            if p != s and low[u] >= num[p]:
                cut[p] = True  # @khop
        if child[s] >= 2:
            cut[s] = True  # @goc-khop
    cuts = [u for u in range(1, n + 1) if cut[u]]
    bridges.sort()
    out = [" ".join(map(str, [len(cuts)] + cuts))]  # @in
    out.append(str(len(bridges)))
    out.extend(f"{a} {b}" for a, b in bridges)
    print("\n".join(out))


main()
