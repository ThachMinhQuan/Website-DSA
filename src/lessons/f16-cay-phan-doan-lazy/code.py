# F16. Ruộng bậc thang: cộng x vào cả đoạn [l, r], hỏi tổng đoạn. Cây phân đoạn với lan truyền lười.
# Nút bị phủ trọn bởi đoạn cập nhật: sửa tổng của nút và ghi "nợ" lz[node], không đi xuống.
# Chỉ khi cần đi xuống nút đó (lần cập nhật hay câu hỏi sau) mới trả nợ cho hai con (push).
# Độ sâu đệ quy chỉ khoảng log2(n) + 1.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("BACTHANG.INP"):
        sys.stdin = open("BACTHANG.INP", "r")
        sys.stdout = open("BACTHANG.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    a = [0] + data[2:2 + n]
    sm = [0] * (4 * n)
    lz = [0] * (4 * n)

    # trả nợ của nút cho hai con trước khi đi xuống
    def push(node, l, r):
        x = lz[node]
        if x == 0:
            return
        mid = (l + r) // 2
        sm[2 * node] += x * (mid - l + 1)
        lz[2 * node] += x
        sm[2 * node + 1] += x * (r - mid)
        lz[2 * node + 1] += x
        lz[node] = 0  # @day

    def build(node, l, r):
        if l == r:
            sm[node] = a[l]
            return
        mid = (l + r) // 2
        build(2 * node, l, mid)
        build(2 * node + 1, mid + 1, r)
        sm[node] = sm[2 * node] + sm[2 * node + 1]

    def update(node, l, r, u, v, x):
        if v < l or r < u: return  # @up-ngoai
        if u <= l and r <= v:
            # cộng x vào mọi phần tử nút quản lý: tổng tăng x·độ dài, ghi nợ cho các con
            sm[node] += x * (r - l + 1)
            lz[node] += x; return  # @up-phu
        push(node, l, r)
        mid = (l + r) // 2
        update(2 * node, l, mid, u, v, x)
        update(2 * node + 1, mid + 1, r, u, v, x)
        sm[node] = sm[2 * node] + sm[2 * node + 1]  # @up-gop

    def query(node, l, r, u, v):
        if v < l or r < u: return 0  # @q-ngoai
        if u <= l and r <= v: return sm[node]  # @q-phu
        push(node, l, r)
        mid = (l + r) // 2
        return query(2 * node, l, mid, u, v) + query(2 * node + 1, mid + 1, r, u, v)  # @q-gop

    build(1, 1, n)  # @dung
    out = []
    p = 2 + n
    for _ in range(q):
        if data[p] == 1:
            update(1, 1, n, data[p + 1], data[p + 2], data[p + 3])
            p += 4
        else:
            out.append(query(1, 1, n, data[p + 1], data[p + 2]))  # @hoi
            p += 3
    print("\n".join(map(str, out)))


main()
