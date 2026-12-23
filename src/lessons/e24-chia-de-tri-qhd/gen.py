# Sinh dữ liệu CHIACA. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, k, hi = 10000, 20, 10**6
else:
    n = rng.randint(1, 14)
    k = rng.randint(1, n)
    hi = rng.choice([3, 20, 10**6])
print(n, k)
print(*[rng.randint(0, hi) for _ in range(n)])
