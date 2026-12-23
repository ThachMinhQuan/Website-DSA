# Sinh dữ liệu CATGO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 100000
    a = [rng.randint(1, 10**9) for _ in range(n)]
    m = rng.randint(10**9, 2 * 10**9)
else:
    n = rng.randint(1, 8)
    hi = rng.choice([1, 5, 30, 300])
    a = [rng.randint(1, hi) for _ in range(n)]
    total = sum(a)
    m = rng.choice([1, rng.randint(1, total), total, total + 1, rng.randint(1, 3 * total)])
sys.stdout.write(f"{n} {m}\n{' '.join(map(str, a))}\n")
