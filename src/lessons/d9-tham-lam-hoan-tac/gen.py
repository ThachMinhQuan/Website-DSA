# Sinh dữ liệu COPHIEU. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    p = [rng.randint(1, 10**9) for _ in range(n)]
else:
    n = rng.randint(1, 40)
    hi = rng.choice([3, 10, 100])
    p = [rng.randint(1, hi) for _ in range(n)]
print(n)
print(*p)
