# Đối chiếu LOTRINH theo cách khác: dấu diện tích tam giác (công thức shoelace) cho trái/phải;
# khi thẳng hàng, xe đi thẳng đúng khi P(i) nằm giữa P(i−1) và P(i+1) (xét khoảng toạ độ).
import sys

data = sys.stdin.read().split()
n = int(data[0])
p = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
s = ""
for i in range(1, n - 1):
    (ax, ay), (bx, by), (cx, cy) = p[i - 1], p[i], p[i + 1]
    area2 = ax * (by - cy) + bx * (cy - ay) + cx * (ay - by)
    if area2 > 0:
        s += "T"
    elif area2 < 0:
        s += "P"
    else:
        between = min(ax, cx) <= bx <= max(ax, cx) and min(ay, cy) <= by <= max(ay, cy)
        s += "S" if between and (ax, ay) != (cx, cy) else "Q"
print(s.count("T"), s.count("P"))
print(s)
