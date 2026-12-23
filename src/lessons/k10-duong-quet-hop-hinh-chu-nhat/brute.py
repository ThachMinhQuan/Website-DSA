# Đối chiếu PHUBAT: nén cả x lẫn y thành lưới ô, cộng diện tích mọi ô bị ít nhất một tấm phủ. O(n³).
import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
r = [data[1 + 4 * i: 5 + 4 * i] for i in range(n)]
xs = sorted({v for a in r for v in (a[0], a[2])})
ys = sorted({v for a in r for v in (a[1], a[3])})
area = 0
for i in range(len(xs) - 1):
    for j in range(len(ys) - 1):
        cx, cy = xs[i], ys[j]
        if any(a[0] <= cx < a[2] and a[1] <= cy < a[3] for a in r):
            area += (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j])
print(area)
