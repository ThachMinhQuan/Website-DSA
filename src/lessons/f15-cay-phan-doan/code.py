# F15. Cây phân đoạn: gán một phần tử, hỏi tổng một đoạn
# Bản đệ quy giống hệt C++ để học. Độ sâu đệ quy chỉ khoảng log2(n) + 1 <= 19.
# Với n, q = 2*10^5, bản này chậm trong Python: xem bản không đệ quy ở tab bên cạnh.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("DOANSUM.INP"):
        sys.stdin = open("DOANSUM.INP", "r")
        sys.stdout = open("DOANSUM.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]       # a[1..n]
    t = [0] * (4 * n)                               # t[node] = tổng đoạn nút quản lý

    def build(node, l, r):                                            # @build-vao
        if l == r:                                                    # @build-la
            t[node] = a[l]                                            # @build-la
            return
        mid = (l + r) // 2                                            # @build-chia
        build(2 * node, l, mid)                                       # @build-chia
        build(2 * node + 1, mid + 1, r)                               # @build-chia
        t[node] = t[2 * node] + t[2 * node + 1]                       # @build-gop

    def update(node, l, r, pos, val):                                 # @up-vao
        if l == r:                                                    # @up-la
            t[node] = val                                             # @up-la
            return
        mid = (l + r) // 2                                            # @up-chia
        if pos <= mid: update(2 * node, l, mid, pos, val)             # @up-chia
        else: update(2 * node + 1, mid + 1, r, pos, val)              # @up-chia
        t[node] = t[2 * node] + t[2 * node + 1]                       # @up-gop

    def query(node, l, r, u, v):                                      # @q-vao
        if v < l or r < u: return 0                                   # @q-ngoai
        if u <= l and r <= v: return t[node]                          # @q-phu-du
        mid = (l + r) // 2                                            # @q-chia
        left = query(2 * node, l, mid, u, v)                          # @q-chia
        right = query(2 * node + 1, mid + 1, r, u, v)                 # @q-chia
        return left + right                                           # @q-gop

    build(1, 1, n)                                                    # @main-build
    out = []
    p = 2 + n
    for _ in range(q):
        if data[p] == b"1":
            update(1, 1, n, int(data[p + 1]), int(data[p + 2]))       # @main-update
        else:
            out.append(query(1, 1, n, int(data[p + 1]), int(data[p + 2])))  # @main-query
        p += 3
    sys.stdout.write("\n".join(map(str, out)) + ("\n" if out else ""))


main()
