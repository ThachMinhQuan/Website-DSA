# Sinh dữ liệu MATRAN. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
MOD = 1_000_000_007
if mode == "max":
    k = 10
    c = [rng.randrange(MOD) for _ in range(k)]
    a = [rng.randrange(MOD) for _ in range(k)]
    ns = [10**18 - i for i in range(10)]
else:
    k = rng.randint(1, 4)
    c = [rng.choice([0, 1, 2, rng.randint(0, 10), rng.randrange(MOD)]) for _ in range(k)]
    a = [rng.choice([0, 1, rng.randint(0, 100), rng.randrange(MOD)]) for _ in range(k)]
    ns = [rng.choice([0, k - 1, k, rng.randint(0, 50), rng.randint(0, 3000)]) for _ in range(rng.randint(1, 10))]
sys.stdout.write(f"{k}\n{' '.join(map(str, c))}\n{' '.join(map(str, a))}\n{len(ns)}\n{' '.join(map(str, ns))}\n")
