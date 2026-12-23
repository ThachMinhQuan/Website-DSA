# Đối chiếu RADAR bằng atan2 trên hướng đã rút gọn (chia UCLN), đưa về [0, 2π). Hai điểm cùng hướng có cùng hướng rút gọn
# nên cùng góc tuyệt đối; với toạ độ nhỏ, hai hướng khác nhau cách nhau đủ xa để số thực không nhầm.
import math
import sys

data = sys.stdin.read().split()
n = int(data[0])
t = []
for i in range(n):
    x, y = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    g = math.gcd(abs(x), abs(y))
    a = math.atan2(y // g, x // g)
    if a < 0:
        a += 2 * math.pi
    t.append((a, x * x + y * y, i + 1))
t.sort()
print(" ".join(str(p[2]) for p in t))
