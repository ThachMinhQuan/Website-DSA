# G14. Bản đồ du lịch: Floyd-Warshall, khoảng cách ngắn nhất giữa mọi cặp đỉnh.
# Sau khi xét xong đỉnh trung gian k, d[i][j] là đường ngắn nhất chỉ đi qua các đỉnh trung gian 1..k.
# Cạnh có thể âm (đề bảo đảm không có chu trình âm).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("DULICH.INP"):
        sys.stdin = open("DULICH.INP", "r")
        sys.stdout = open("DULICH.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    INF = float("inf")
    d = [[INF] * (n + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        d[i][i] = 0  # @khoi-tao
    p = 2
    for _ in range(m):
        u, v, w = data[p], data[p + 1], data[p + 2]
        p += 3
        d[u][v] = min(d[u][v], w)  # @canh
    for k in range(1, n + 1):  # @trung-gian
        dk = d[k]
        for i in range(1, n + 1):
            dik = d[i][k]
            if dik == INF:
                continue
            # Cả hàng i một lượt: d[i][j] = min(d[i][j], d[i][k] + d[k][j]); INF + số vẫn là INF.
            d[i] = [a if a <= dik + b else dik + b for a, b in zip(d[i], dk)]  # @gian
    q = data[p]
    p += 1
    out = []
    for _ in range(q):
        u, v = data[p], data[p + 1]
        p += 2
        out.append(str(-1 if d[u][v] == INF else d[u][v]))  # @tra-loi
    print("\n".join(out))


main()
