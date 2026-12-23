# E15. Chọn một tập đỉnh của cây, không có hai đỉnh kề nhau, tổng trọng số lớn nhất.
# f1[v] = tốt nhất trong cây con gốc v khi CHỌN v; f0[v] = khi KHÔNG chọn v.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("TIEC.INP"):
        sys.stdin = open("TIEC.INP", "r")
        sys.stdout = open("TIEC.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    w = [0] + [int(x) for x in data[1 : n + 1]]
    adj = [[] for _ in range(n + 1)]
    pos = n + 1
    for _ in range(n - 1):
        u, v = int(data[pos]), int(data[pos + 1])
        pos += 2
        adj[u].append(v)
        adj[v].append(u)
    # thứ tự BFS từ gốc 1: cha luôn đứng trước con (không đệ quy)
    order = [1]
    par = [0] * (n + 1)
    for u in order:
        for v in adj[u]:
            if v != par[u]:
                par[v] = u
                order.append(v)
    f0 = [0] * (n + 1)
    f1 = w[:]  # @khoi-tao
    # duyệt ngược: mọi con xong trước cha, rồi gửi kết quả lên cha
    for i in range(n - 1, 0, -1):
        v = order[i]
        p = par[v]
        f1[p] += f0[v]  # @cha-chon
        f0[p] += f0[v] if f0[v] > f1[v] else f1[v]  # @cha-bo
    print(max(f0[1], f1[1]))  # @in-kq


main()
