# F1. Xếp hàng: danh sách liên kết đôi cài bằng mảng nxt/prv, nút 0 là lính canh (vừa là đầu vừa là cuối).
# Chuyển một người hay cho một người rời hàng chỉ đổi vài con trỏ: O(1) mỗi thao tác, không phải dời cả mảng.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("XEPHANG.INP"):
        sys.stdin = open("XEPHANG.INP", "r")
        sys.stdout = open("XEPHANG.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # hàng ban đầu 1, 2, ..., n nối vòng qua lính canh 0
    nxt = [(v + 1) % (n + 1) for v in range(n + 1)]
    prv = [(v - 1) % (n + 1) for v in range(n + 1)]

    def unlink(v):  # gỡ v ra khỏi hàng
        nxt[prv[v]], prv[nxt[v]] = nxt[v], prv[v]  # @go

    def link_after(x, y):  # chèn y ngay sau x
        nxt[y], prv[y], prv[nxt[x]], nxt[x] = nxt[x], x, y, y  # @chen

    cnt = n
    pos = 2
    for _ in range(q):
        if data[pos] == b"1":
            x, y = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            unlink(y)
            link_after(x, y)
        else:
            unlink(int(data[pos + 1]))
            pos += 2
            cnt -= 1
    out = []
    v = nxt[0]
    while v != 0:
        out.append(v)
        v = nxt[v]
    print(cnt)  # @in-kq
    if out: print(*out)  # @duyet


main()
