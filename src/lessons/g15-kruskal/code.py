# G15. Kéo điện: cây khung nhỏ nhất bằng Kruskal.
# Xét cạnh theo chi phí tăng dần (bằng nhau thì theo thứ tự đầu vào); cạnh nối hai nhóm khác nhau thì chọn.
# DSU (nén đường đi + hợp theo kích thước) cho biết hai đầu cạnh đã cùng nhóm chưa.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("KEODIEN.INP"):
        sys.stdin = open("KEODIEN.INP", "r")
        sys.stdout = open("KEODIEN.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    eu = data[2:2 + 3 * m:3]
    ev = data[3:3 + 3 * m:3]
    ew = data[4:4 + 3 * m:3]
    order = sorted(range(m), key=ew.__getitem__)  # @sap-xep
    par = list(range(n + 1))
    sz = [1] * (n + 1)

    def find_root(x):
        while par[x] != x:
            par[x] = par[par[x]]  # nén nửa đường: trỏ lên ông
            x = par[x]
        return x

    total = 0
    chosen = 0
    for i in order:
        a, b = find_root(eu[i]), find_root(ev[i])  # @xet
        if a == b:
            continue  # @loai
        if sz[a] < sz[b]:
            a, b = b, a
        par[b] = a
        sz[a] += sz[b]
        total += ew[i]  # @chon
        chosen += 1
    print(-1 if chosen < n - 1 else total)  # @in


main()
