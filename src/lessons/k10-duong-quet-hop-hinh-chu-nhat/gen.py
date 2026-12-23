# Sinh dữ liệu PHUBAT. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 6, toạ độ [0, 10] (chồng nhau, chung cạnh, lồng nhau). Bộ max: n = 10^4, toạ độ tới 10^9.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
M = 10 ** 9 if mode == "max" else 10
n = 10000 if mode == "max" else rng.randint(1, 6)
rows = []
for _ in range(n):
    x1, x2 = sorted(rng.sample(range(M + 1), 2))
    y1, y2 = sorted(rng.sample(range(M + 1), 2))
    rows.append(f"{x1} {y1} {x2} {y2}")
print(n)
print("\n".join(rows))
