# Đối chiếu HONUOC bằng số vòng quấn (winding number): cộng góc có hướng nhìn từ Q tới từng cạnh.
# Tổng ≈ ±2π thì trong, ≈ 0 thì ngoài. Biên kiểm tra riêng bằng số nguyên.
import math
import sys

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
p = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
pos = 2 + 2 * n
out = []
for _ in range(q):
    qx, qy = data[pos], data[pos + 1]
    pos += 2
    on = False
    for i in range(n):
        (x1, y1), (x2, y2) = p[i], p[(i + 1) % n]
        if (x2 - x1) * (qy - y1) - (y2 - y1) * (qx - x1) == 0 and min(x1, x2) <= qx <= max(x1, x2) and min(y1, y2) <= qy <= max(y1, y2):
            on = True
    if on:
        out.append("BIEN")
        continue
    w = 0.0
    for i in range(n):
        (x1, y1), (x2, y2) = p[i], p[(i + 1) % n]
        a1 = math.atan2(y1 - qy, x1 - qx)
        a2 = math.atan2(y2 - qy, x2 - qx)
        d = a2 - a1
        while d > math.pi:
            d -= 2 * math.pi
        while d < -math.pi:
            d += 2 * math.pi
        w += d
    out.append("TRONG" if abs(w) > math.pi else "NGOAI")
print("\n".join(out))
