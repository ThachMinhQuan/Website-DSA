# Sinh dữ liệu CAPTREO. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 12, toạ độ [−6, 6] (có trùng, thẳng hàng, một điểm). Bộ max: n = 10^5, toạ độ ±10^6, nửa số điểm gần đường tròn.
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
            pts.append((round(M * math.cos(a)), round(M * 0.6 * math.sin(a))))
        else:
            pts.append((rng.randint(-M // 2, M // 2), rng.randint(-M // 2, M // 2)))
else:
    n = rng.randint(1, 12)
    if rng.random() < 0.15:
        dx, dy = rng.choice([(1, 0), (0, 1), (1, 1), (2, -1)])
        pts = [(dx * t, dy * t) for t in (rng.randint(-3, 3) for _ in range(n))]
    else:
        pts = [(rng.randint(-6, 6), rng.randint(-6, 6)) for _ in range(n)]
print(len(pts))
print("\n".join(f"{a} {b}" for a, b in pts))
