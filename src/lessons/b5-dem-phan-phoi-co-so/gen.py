# Sinh dữ liệu COSO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    a = [rng.randint(0, 10**9 - 1) for _ in range(n)]
else:
    n = rng.randint(1, 30)
    hi = rng.choice([0, 5, 999, 1000, 10**6, 10**9 - 1])
    a = [rng.randint(0, hi) for _ in range(n)]
    if rng.random() < 0.2:
        a = [rng.choice([0, 999, 1000, 999999, 10**6, 10**9 - 1]) for _ in range(n)]
sys.stdout.write(f"{n}\n{' '.join(map(str, a))}\n")
