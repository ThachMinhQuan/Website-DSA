# Sinh dữ liệu TANGMAX. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, hi = 200000, 10**9
else:
    n, hi = rng.randint(1, 12), rng.choice([5, 20, 100])
print(n)
print(*[rng.randint(1, hi) for _ in range(n)])
