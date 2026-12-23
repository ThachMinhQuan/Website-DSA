# G19. Phân tần số: tô màu đồ thị ít màu nhất (sắc số), in cách tô nhỏ nhất theo thứ tự từ điển.
# Bước 1: tô tham lam theo thứ tự 1..n, mỗi đỉnh lấy màu nhỏ nhất chưa bị láng giềng trước dùng -> cận trên ub.
# Bước 2: thử k = 1, 2, ..., ub - 1 bằng quay lui; đỉnh v chỉ được dùng màu <= (màu lớn nhất đã dùng) + 1
#         (đổi tên màu không làm cách tô xấu đi nên không mất lời giải). Không k nào được thì dùng cách tô tham lam.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("PHATSONG.INP"):
        sys.stdin = open("PHATSONG.INP", "r")
        sys.stdout = open("PHATSONG.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [0] * n  # adj[v]: bit u bật khi u kề v (đánh số từ 0)
    for i in range(m):
        u, v = data[2 + 2 * i] - 1, data[3 + 2 * i] - 1
        adj[u] |= 1 << v
        adj[v] |= 1 << u
    # Bước 1: tham lam
    greedy = [0] * n
    ub = 0
    for v in range(n):
        ban = 0  # tập màu láng giềng đứng trước đã dùng
        for u in range(v):
            if adj[v] >> u & 1:
                ban |= 1 << greedy[u]
        c = 1
        while ban >> c & 1:
            c += 1
        greedy[v] = c  # @tham-lam
        ub = max(ub, c)
    # Bước 2: thử ít màu hơn
    color = [0] * n
    used = []

    def paint(v, top):
        if v == n:
            return True  # @xong
        lim = min(k, top + 1)
        for c in range(1, lim + 1):
            if used[c] & adj[v]:
                continue  # @trung
            color[v] = c  # @to
            used[c] |= 1 << v
            if paint(v + 1, max(top, c)):
                return True
            used[c] ^= 1 << v  # @xoa
        return False  # @het

    k = 1
    while k < ub:
        used = [0] * (k + 1)
        if paint(0, 0):  # @thu-k
            break
        k += 1
    if k == ub:
        color = greedy  # @dung-tham-lam
    print(k)  # @in
    print(" ".join(map(str, color)))


main()
