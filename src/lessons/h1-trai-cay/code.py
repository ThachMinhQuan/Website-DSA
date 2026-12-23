# H1. Thi đua: cộng điểm cho một người, hỏi tổng điểm cả nhóm do một người phụ trách (cây con).
# Trải cây thành mảng: DFS đánh số tin[v] lúc vào v, tout[v] = số lớn nhất đã dùng khi rời v.
# Cây con của v chiếm đúng đoạn liên tiếp [tin[v], tout[v]], nên hỏi cây con = hỏi tổng đoạn (Fenwick).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("THIDUA.INP"):
        sys.stdin = open("THIDUA.INP", "r")
        sys.stdout = open("THIDUA.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]
    adj = [[] for _ in range(n + 1)]
    pos = 2 + n
    for _ in range(n - 1):
        u, v = int(data[pos]), int(data[pos + 1])
        pos += 2
        adj[u].append(v)
        adj[v].append(u)
    # DFS không đệ quy từ gốc 1; it[u] = vị trí láng giềng kế tiếp cần xét của u
    tin = [0] * (n + 1)
    tout = [0] * (n + 1)
    par = [0] * (n + 1)
    it = [0] * (n + 1)
    st = [1]
    timer = 1
    tin[1] = timer  # @goc
    while st:
        u = st[-1]
        if it[u] < len(adj[u]):
            v = adj[u][it[u]]
            it[u] += 1
            if v == par[u]:
                continue
            par[v] = u
            timer += 1
            tin[v] = timer  # @vao
            st.append(v)
        else:
            tout[u] = timer  # @ra
            st.pop()
    # cây Fenwick trên mảng đã trải, dựng O(n)
    bit = [0] * (n + 1)
    for v in range(1, n + 1):
        bit[tin[v]] = a[v]  # @dat
    for i in range(1, n + 1):
        p = i + (i & -i)
        if p <= n:
            bit[p] += bit[i]
    out = []
    for _ in range(q):
        t, v = int(data[pos]), int(data[pos + 1])
        if t == 1:
            x = int(data[pos + 2])
            pos += 3
            i = tin[v]
            while i <= n:
                bit[i] += x  # @cong
                i += i & -i
        else:
            pos += 2
            s = 0
            i = tout[v]
            while i > 0:
                s += bit[i]
                i -= i & -i
            i = tin[v] - 1
            while i > 0:
                s -= bit[i]
                i -= i & -i
            out.append(s)  # @hoi
    print("\n".join(map(str, out)))


main()
