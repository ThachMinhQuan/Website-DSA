# Sinh dữ liệu ANTOAN. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 7, L ≤ 6, điểm trên lưới nhỏ: hay có đường trùng nhau, song song, ba đường đồng quy, miền rỗng/suy biến.
# Bộ max: n = 10^4, L = 10^4; các đường gần tiếp xúc một đường tròn (miền là đa giác nhiều cạnh) xen đường ngẫu nhiên.
import math
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
rows = []
if mode == "max":
    n, L = 10000, 10000
    R = 6000
    for k in range(n):
        t = rng.uniform(0, 2 * math.pi)
        r = R if k % 4 != 3 else rng.uniform(R, R + 2000)  # 1/4 số đường nằm xa hơn, phần lớn bị loại
        px, py = r * math.cos(t), r * math.sin(t)
        dx, dy = -math.sin(t), math.cos(t)  # tiếp tuyến, gốc nằm bên trái
        a = (round(px - 1500 * dx), round(py - 1500 * dy))
        b = (round(px + 1500 * dx), round(py + 1500 * dy))
        rows.append(f"{a[0]} {a[1]} {b[0]} {b[1]}")
else:
    n = rng.randint(1, 7)
    L = rng.randint(2, 6)
    for _ in range(n):
        while True:
            a = (rng.randint(-L, L), rng.randint(-L, L))
            b = (rng.randint(-L, L), rng.randint(-L, L))
            if a != b:
                break
        # thường cho gốc toạ độ nằm bên trái để miền ít khi rỗng
        if rng.random() < 0.75 and (b[0] - a[0]) * (0 - a[1]) - (b[1] - a[1]) * (0 - a[0]) < 0:
            a, b = b, a
        rows.append(f"{a[0]} {a[1]} {b[0]} {b[1]}")
print(n, L)
print("\n".join(rows))
