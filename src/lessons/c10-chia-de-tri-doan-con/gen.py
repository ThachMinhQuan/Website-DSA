# Sinh dữ liệu DOANCON. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, lim = 200000, 10**9
else:
    n = rng.randint(1, 60)
    lim = rng.choice([5, 100, 10**9])
kind = rng.random()
if mode != "max" and kind < 0.15:
    a = [rng.randint(-lim, -1) for _ in range(n)]  # toàn số âm
else:
    a = [rng.randint(-lim, lim) for _ in range(n)]
print(n)
print(*a)
