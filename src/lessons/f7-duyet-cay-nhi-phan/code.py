# F7. Bốn cách duyệt cây nhị phân gốc 1. Một hàm đệ quy cho cả ba thứ tự theo chiều sâu:
# ghi u TRƯỚC khi xuống con trái (trước), GIỮA hai con (giữa), SAU khi xong hai con (sau).
# Theo mức: hàng đợi, lấy nút ra thì đẩy hai con vào. Mỗi cách O(n).
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("DUYETCAY.INP"):
        sys.stdin = open("DUYETCAY.INP", "r")
        sys.stdout = open("DUYETCAY.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    L = [0] * (n + 1)
    R = [0] * (n + 1)
    for u in range(1, n + 1):  # 0 là không có con
        L[u], R[u] = int(data[2 * u - 1]), int(data[2 * u])
    sys.setrecursionlimit(max(1000, 2 * n + 100))
    pre, ino, post = [], [], []

    def dfs(u):
        if u == 0:
            return
        pre.append(u)  # @truoc
        dfs(L[u])
        ino.append(u)  # @giua
        dfs(R[u])
        post.append(u)  # @sau

    dfs(1)
    level = []
    q = deque([1])
    while q:
        u = q.popleft()
        level.append(u)  # @muc
        if L[u]:
            q.append(L[u])
        if R[u]:
            q.append(R[u])
    print(*pre)  # @in-kq
    print(*ino)
    print(*post)
    print(*level)


main()
