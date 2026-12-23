# Sinh dữ liệu HANCHOT. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    jobs = [(rng.randint(1, 100000), rng.randint(1, 10**9)) for _ in range(n)]
else:
    n = rng.randint(1, 11)
    dmax = rng.randint(1, n)
    jobs = [(rng.randint(1, dmax), rng.randint(1, 20)) for _ in range(n)]
print(n)
for d, p in jobs:
    print(d, p)
