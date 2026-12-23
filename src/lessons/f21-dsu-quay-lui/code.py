# F21. Cầu phao: DSU có quay lui (hoàn tác lần nối gần nhất).
# Không nén đường đi (nén sẽ sửa nhiều cha, không hoàn tác rẻ được); thay vào đó gộp theo kích thước để
# cây cao O(log n). Mỗi lần nối chỉ đổi đúng một cha và một kích thước, nên ghi vào ngăn xếp để huỷ được.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("CAUPHAO.INP"):
        sys.stdin = open("CAUPHAO.INP", "r")
        sys.stdout = open("CAUPHAO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    par = list(range(n + 1))
    sz = [1] * (n + 1)
    hist = []  # gốc bị gắn vào gốc khác ở mỗi lần nối; 0 nếu lần nối đó không đổi gì
    out = []
    p = 2
    for _ in range(q):
        t = data[p]
        p += 1
        if t == b"3":
            # huỷ lần nối gần nhất chưa bị huỷ
            v = hist.pop()  # @lay
            if v:
                u = par[v]
                sz[u] -= sz[v]
                par[v] = v  # @hoan-tac
            continue
        u, v = int(data[p]), int(data[p + 1])
        p += 2
        while par[u] != u:
            u = par[u]  # @goc
        while par[v] != v:
            v = par[v]
        if t == b"2":
            out.append("YES" if u == v else "NO")  # @hoi
            continue
        if u == v:
            hist.append(0)  # @trung
            continue
        if sz[u] < sz[v]:
            u, v = v, u
        par[v] = u  # @noi
        sz[u] += sz[v]
        hist.append(v)  # @ghi
    print("\n".join(out))


main()
