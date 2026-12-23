# Sinh dữ liệu TAMPHAN. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 20000
    pts = [(rng.randint(0, 10**9), rng.randint(1, 10**4)) for _ in range(n)]
else:
    n = rng.randint(1, 10)
    hi = rng.choice([0, 3, 20, 10**9])
    wmax = rng.choice([1, 5, 10**4])
    pts = [(rng.randint(0, hi), rng.randint(1, wmax)) for _ in range(n)]
sys.stdout.write(f"{n}\n" + "".join(f"{x} {y}\n" for x, y in pts))
