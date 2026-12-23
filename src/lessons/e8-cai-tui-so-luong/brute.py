# Vét cạn: thử mọi số lượng lấy của từng loại (0..c_i), giữ các phương án không quá W.
import sys

data = sys.stdin.read().split()
n, W = int(data[0]), int(data[1])
items = [tuple(int(x) for x in data[2 + 3 * i : 5 + 3 * i]) for i in range(n)]
best = 0


def go(i, cap, val):
    global best
    if i == n:
        best = max(best, val)
        return
    w, v, c = items[i]
    k = 0
    while k <= c and k * w <= cap:
        go(i + 1, cap - k * w, val + k * v)
        k += 1


go(0, W, 0)
print(best)
