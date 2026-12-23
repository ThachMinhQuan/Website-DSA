# Sinh dữ liệu LUOI. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    m = n = 500
    lo, hi = -10**9, 10**9
else:
    m, n = rng.randint(1, 6), rng.randint(1, 6)
    r = rng.choice([2, 9, 50])
    lo, hi = -r, r
print(m, n)
for _ in range(m):
    print(*[rng.randint(lo, hi) for _ in range(n)])
