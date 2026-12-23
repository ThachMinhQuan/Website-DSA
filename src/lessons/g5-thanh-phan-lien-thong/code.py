# G5. Quần đảo: tô màu từng thành phần liên thông của đồ thị vô hướng.
# Duyệt đỉnh 1..n; gặp đỉnh chưa tô thì mở màu mới và loang (DFS bằng ngăn xếp) tô cả thành phần.
# Thành phần được đánh số theo thứ tự đỉnh nhỏ nhất của nó.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("QUANDAO2.INP"):
        sys.stdin = open("QUANDAO2.INP", "r")
        sys.stdout = open("QUANDAO2.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = data[2 + 2 * i], data[3 + 2 * i]
        adj[u].append(v)
        adj[v].append(u)
    color = [0] * (n + 1)
    sizes = []
    k = 0
    for s in range(1, n + 1):
        if color[s]:
            continue
        k += 1
        color[s] = k  # @mau-moi
        st = [s]
        sz = 0
        while st:
            u = st.pop()  # @lay
            sz += 1
            for v in adj[u]:
                if not color[v]:
                    color[v] = k  # @to
                    st.append(v)
        sizes.append(sz)  # @xong
    print(k)
    print(*sizes)
    print(*color[1:])  # @in


main()
