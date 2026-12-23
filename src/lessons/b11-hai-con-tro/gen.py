# Sinh dữ liệu CUASO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    a = [rng.randint(0, 10**9) for _ in range(n)]
    S = 10**13
else:
    n = rng.randint(1, 12)
    hi = rng.choice([0, 3, 10, 10**9])
    a = [rng.randint(0, hi) for _ in range(n)]
    S = rng.randint(0, max(1, sum(a)))
    if rng.random() < 0.15:
        S = 0
sys.stdout.write(f"{n} {S}\n{' '.join(map(str, a))}\n")
