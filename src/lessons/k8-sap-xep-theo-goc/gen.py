# Sinh dữ liệu RADAR. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 10, toạ độ [−4, 4] khác (0, 0): nhiều điểm cùng hướng, trùng nhau, nằm trên các trục.
# Bộ max: n = 5·10^4, toạ độ ±10^6.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
M = 10 ** 6 if mode == "max" else 4
n = 50000 if mode == "max" else rng.randint(1, 10)
pts = []
while len(pts) < n:
    r = rng.random()
    if pts and r < 0.25:  # cùng hướng với một điểm có sẵn
        x, y = rng.choice(pts)
        k = rng.choice([1, 2, 3])
        p = (x * k, y * k)
        if max(abs(p[0]), abs(p[1])) > M:
            continue
    elif r < 0.4:  # nằm trên trục
        v = rng.randint(1, M) * rng.choice([1, -1])
        p = rng.choice([(v, 0), (0, v)])
    else:
        p = (rng.randint(-M, M), rng.randint(-M, M))
    if p != (0, 0):
        pts.append(p)
print(n)
print("\n".join(f"{a} {b}" for a, b in pts))
