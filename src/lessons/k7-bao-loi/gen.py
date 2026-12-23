# Sinh dữ liệu HANGRAO. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 10, toạ độ [−4, 4] (nhiều điểm trùng, thẳng hàng; có bộ toàn thẳng hàng, bộ một điểm).
# Bộ max: n = 10^5, toạ độ ±10^6; một nửa điểm gần đường tròn lớn để bao có nhiều đỉnh.
import math
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
pts = []
if mode == "max":
    n, M = 100000, 10 ** 6
    for k in range(n):
        if k % 2:
            a = rng.uniform(0, 2 * math.pi)
            pts.append((round(M * math.cos(a)), round(M * math.sin(a))))
        else:
            pts.append((rng.randint(-M // 2, M // 2), rng.randint(-M // 2, M // 2)))
else:
    n = rng.randint(1, 10)
    kind = rng.randint(0, 6)
    if kind == 0:  # toàn thẳng hàng
        dx, dy = rng.choice([(1, 0), (0, 1), (1, 1), (1, -2)])
        x0, y0 = rng.randint(-2, 2), rng.randint(-2, 2)
        pts = [(x0 + dx * t, y0 + dy * t) for t in (rng.randint(-2, 2) for _ in range(n))]
    else:
        pts = [(rng.randint(-4, 4), rng.randint(-4, 4)) for _ in range(n)]
print(len(pts))
print("\n".join(f"{a} {b}" for a, b in pts))
