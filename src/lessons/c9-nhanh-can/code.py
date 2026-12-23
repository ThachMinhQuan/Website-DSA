# C9. Người du lịch (TSP) bằng nhánh cận
# Cận dưới tại một nút: chi phí đã đi + cạnh ra rẻ nhất của thành phố đang đứng
#                      + cạnh ra rẻ nhất của mỗi thành phố chưa thăm
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("TSP.INP"):
        sys.stdin = open("TSP.INP", "r")
        sys.stdout = open("TSP.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [[int(data[1 + i * n + j]) for j in range(n)] for i in range(n)]
    min_out = [0 if n == 1 else min(c[i][j] for j in range(n) if j != i) for i in range(n)]
    used = [False] * n
    used[0] = True
    best = [float("inf")]

    # đã thăm k thành phố, đang ở u, đã tốn cost; rest_min = tổng min_out của thành phố chưa thăm
    def go(k, u, cost, rest_min):
        if k == n:
            total = cost + c[u][0]  # @ve-dau
            if total < best[0]:
                best[0] = total  # @cap-nhat
            return
        if cost + min_out[u] + rest_min >= best[0]:
            return  # @cat
        row = c[u]
        for v in range(1, n):
            if not used[v]:
                used[v] = True  # @di
                go(k + 1, v, cost + row[v], rest_min - min_out[v])
                used[v] = False

    go(1, 0, 0, sum(min_out[1:]))
    print(best[0])  # @in-kq


main()
