# F11. Quần đảo: các tập rời nhau (DSU). Mỗi nhóm đảo là một cây, đại diện là gốc.
# find đi lên gốc rồi nén đường: mọi nút trên đường trỏ thẳng vào gốc. unite nối gốc cây nhỏ vào gốc cây lớn.
# Hai kỹ thuật cùng nhau cho chi phí trung bình gần như O(1) mỗi thao tác.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("QUANDAO.INP"):
        sys.stdin = open("QUANDAO.INP", "r")
        sys.stdout = open("QUANDAO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    par = list(range(n + 1))  # ban đầu mỗi đảo là một nhóm riêng
    sz = [1] * (n + 1)

    def find(u):
        r = u
        while par[r] != r: r = par[r]  # @len-goc
        while u != r:
            nx = par[u]
            par[u] = r  # @nen
            u = nx
        return r

    groups, biggest = n, 1
    out = []
    for k in range(q):
        t, u, v = int(data[2 + 3 * k]), int(data[3 + 3 * k]), int(data[4 + 3 * k])
        a, b = find(u), find(v)
        if t == 1:
            if a == b: continue  # @cung
            if sz[a] < sz[b]:
                a, b = b, a  # a là cây lớn hơn
            par[b] = a  # @noi
            sz[a] += sz[b]
            groups -= 1
            biggest = max(biggest, sz[a])
        else:
            out.append("YES" if a == b else "NO")  # @hoi
    out.append(f"{groups} {biggest}")  # @in-kq
    print("\n".join(out))


main()
