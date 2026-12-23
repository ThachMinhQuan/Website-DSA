# G1. Mạng bạn bè: giữ đồ thị vô hướng khi thêm/xoá cạnh, cuối cùng in danh sách kề.
# Ma trận kề n×n quá lớn khi n = 10^5 (10^10 ô); danh sách cạnh xoá chậm (phải tìm).
# Danh sách kề dạng set: thêm/xoá O(1) trung bình, cuối cùng sắp xếp để in.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("BANBE.INP"):
        sys.stdin = open("BANBE.INP", "r")
        sys.stdout = open("BANBE.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    adj = [set() for _ in range(n + 1)]
    for k in range(q):
        t, u, v = data[2 + 3 * k], data[3 + 3 * k], data[4 + 3 * k]
        if t == 1:
            # cạnh vô hướng: ghi ở cả hai đầu
            adj[u].add(v)  # @them
            adj[v].add(u)
        else:
            adj[u].discard(v)  # @xoa
            adj[v].discard(u)
    out = []
    for u in range(1, n + 1):
        out.append(" ".join(map(str, [len(adj[u])] + sorted(adj[u]))))  # @in
    print("\n".join(out))


main()
