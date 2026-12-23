# Sinh dữ liệu SANG. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, q = 5000000, 100000
else:
    n = rng.choice([1, 2, 3, 4, rng.randint(1, 100), rng.randint(1, 2000)])
    q = rng.randint(1, 10)
xs = [rng.randint(1, n) for _ in range(q)]
if mode != "max":
    xs[0] = n
sys.stdout.write(f"{n} {q}\n{' '.join(map(str, xs))}\n")
