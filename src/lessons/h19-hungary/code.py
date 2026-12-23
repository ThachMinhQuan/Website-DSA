# H19. Phân công: n thợ, n việc, thợ i làm việc j tốn a[i][j]; mỗi thợ một việc, tổng nhỏ nhất.
# Thuật toán Hungary với thế vị u (hàng), v (cột): chi phí rút gọn a[i][j] − u[i] − v[j] luôn ≥ 0,
# ô có rút gọn 0 là "cạnh chặt". Thêm lần lượt từng thợ: mở rộng cây đường luân phiên qua cạnh chặt;
# khi kẹt thì đổi thế vị một lượng delta nhỏ nhất để có thêm cạnh chặt; gặp việc trống thì đảo đường. O(n³).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("PHANCONG.INP"):
        sys.stdin = open("PHANCONG.INP", "r")
        sys.stdout = open("PHANCONG.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    a = [[0] * (n + 1)] + [[0] + data[1 + i * n: 1 + (i + 1) * n] for i in range(n)]
    INF = float("inf")
    u = [0] * (n + 1)
    v = [0] * (n + 1)
    p = [0] * (n + 1)  # p[j]: thợ đang giữ việc j (cột 0 là cột ảo)
    way = [0] * (n + 1)
    for i in range(1, n + 1):
        p[0] = i  # @hang
        j0 = 0
        minv = [INF] * (n + 1)
        used = [False] * (n + 1)
        while True:
            used[j0] = True
            i0 = p[j0]
            ai = a[i0]
            ui = u[i0]
            delta = INF
            j1 = 0
            for j in range(1, n + 1):
                if used[j]:
                    continue
                cur = ai[j] - ui - v[j]
                if cur < minv[j]:
                    minv[j] = cur  # @xet
                    way[j] = j0
                if minv[j] < delta:
                    delta = minv[j]
                    j1 = j
            for j in range(n + 1):
                if used[j]:
                    u[p[j]] += delta  # @the
                    v[j] -= delta
                else:
                    minv[j] -= delta
            j0 = j1  # @mo-rong
            if p[j0] == 0:
                break
        while True:
            j1 = way[j0]
            p[j0] = p[j1]  # @dao
            j0 = j1
            if j0 == 0:
                break
    job = [0] * (n + 1)
    for j in range(1, n + 1):
        job[p[j]] = j
    print(-v[0])  # @in
    print(" ".join(map(str, job[1:])))


main()
