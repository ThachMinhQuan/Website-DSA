# Sinh dữ liệu NHAYDA. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, k, hi = 500000, 1000, 10**9
else:
    n = rng.randint(1, 14)
    k, hi = rng.randint(1, n), rng.choice([5, 20, 10**9])
print(n, k)
print(*[rng.randint(-hi, hi) for _ in range(n)])
