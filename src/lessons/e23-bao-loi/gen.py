# Sinh dữ liệu CHUYENHANG. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, C, hi = 200000, 10**9, 100
else:
    n = rng.randint(1, 14)
    hi = rng.choice([3, 10, 100])
    C = rng.choice([1, rng.randint(1, 200), rng.randint(1, 10**9)])
print(n, C)
print(*[rng.randint(1, hi) for _ in range(n)])
