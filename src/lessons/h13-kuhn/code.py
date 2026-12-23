# H13. Ghép việc: cặp ghép lớn nhất trên đồ thị hai phía bằng thuật toán Kuhn (đường tăng luân phiên).
# Lần lượt từng bạn u: DFS tìm việc v chưa xét trong lượt này; v còn trống thì nhận luôn,
# v đã có người thì "đòi": thử cho người đang giữ v đi tìm việc khác. Tìm được thì đảo cả đường.
# Viết DFS bằng ngăn xếp: st chứa các bạn trên đường đang thử. O(n · m).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("GHEPVIEC.INP"):
        sys.stdin = open("GHEPVIEC.INP", "r")
        sys.stdout = open("GHEPVIEC.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k, m = data[0], data[1], data[2]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        adj[data[3 + 2 * i]].append(data[4 + 2 * i])
    ml = [0] * (n + 1)
    mr = [0] * (k + 1)
    seen = [0] * (k + 1)
    it = [0] * (n + 1)
    matched = 0
    for root in range(1, n + 1):
        it[root] = 0  # @thu
        st = [root]
        found = False
        while st and not found:
            u = st[-1]
            if it[u] == len(adj[u]):
                st.pop()  # @that-bai
                continue
            v = adj[u][it[u]]
            it[u] += 1
            if seen[v] == root:
                continue  # @xet
            seen[v] = root
            if mr[v] == 0:  # @tu-do
                cur = v  # đảo đường: mỗi bạn trên st nhận việc mới
                for w in reversed(st):
                    prev = ml[w]
                    ml[w] = cur  # @dao
                    mr[cur] = w
                    cur = prev
                found = True
            else:
                it[mr[v]] = 0  # @doi
                st.append(mr[v])
        if found:
            matched += 1
    print(matched)  # @in
    print(" ".join(map(str, ml[1:])))


main()
