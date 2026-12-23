# H11. Cụm bền: tách mạng thành các khối song liên thông đỉnh (gỡ một máy bất kỳ trong khối, phần còn lại vẫn thông).
# Tarjan không đệ quy với num/low như G9, thêm ngăn xếp đỉnh vs. Khi xong con u của p mà low[u] >= num[p]:
# p tách cây con của u ra, nên lấy các đỉnh trên vs tới u, cộng thêm p, được một khối. Máy lẻ loi là một khối 1 đỉnh.
# Đỉnh khớp thuộc nhiều khối; các khối nối với nhau qua đỉnh khớp thành cây khối–khớp.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("CUMBEN.INP"):
        sys.stdin = open("CUMBEN.INP", "r")
        sys.stdout = open("CUMBEN.OUT", "w")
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
    cnt = [0] * (n + 1)  # số khối chứa mỗi đỉnh
    timer = 0
    blocks = 0
    biggest = 0
    for s in range(1, n + 1):
        if num[s]:
            continue
        timer += 1
        num[s] = low[s] = timer  # @goc
        if not adj[s]:  # máy lẻ loi: khối một đỉnh
            cnt[s] += 1  # @le
            blocks += 1
            biggest = max(biggest, 1)
            continue
        st = [s]
        vs = [s]
        while st:
            u = st[-1]
            if it[u] < len(adj[u]):
                v, eid = adj[u][it[u]]
                it[u] += 1
                if eid == pe[u]:
                    continue
                if num[v]:
                    if num[v] < low[u]:
                        low[u] = num[v]  # @nguoc
                else:
                    pe[v] = eid
                    timer += 1
                    num[v] = low[v] = timer  # @cay
                    st.append(v)
                    vs.append(v)
                continue
            st.pop()
            if not st:
                break
            p = st[-1]
            if low[u] < low[p]:
                low[p] = low[u]  # @cap-nhat
            if low[u] >= num[p]:  # @tach
                sz = 1  # tính cả p
                while True:
                    x = vs.pop()
                    cnt[x] += 1  # @khoi
                    sz += 1
                    if x == u:
                        break
                cnt[p] += 1
                blocks += 1
                biggest = max(biggest, sz)
    print(blocks, biggest)  # @in
    print(" ".join(map(str, cnt[1:])))


main()
