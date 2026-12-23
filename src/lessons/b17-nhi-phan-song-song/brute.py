# Đối chiếu cho TUOICAY: mô phỏng từng ngày, cộng thẳng vào từng cây.
import sys

data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
need = list(map(int, data[2:2 + n]))
water = [0] * n
ans = [-1] * n
pos = 2 + n
for t in range(1, m + 1):
    l, r, v = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    for i in range(l - 1, r):
        water[i] += v
    for i in range(n):
        if ans[i] == -1 and water[i] >= need[i]:
            ans[i] = t
print(" ".join(map(str, ans)))
