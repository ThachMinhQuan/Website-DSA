# Sinh dữ liệu DUONGDI. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m, wmax = 100000, 200000, 10**9
else:
    n = rng.randint(1, 8)
    m = rng.randint(0, 16)
    wmax = rng.choice([0, 3, 9])
s = rng.randint(1, n)
edges = [f"{rng.randint(1, n)} {rng.randint(1, n)} {rng.randint(0, wmax)}" for _ in range(m)]
sys.stdout.write(f"{n} {m} {s}\n" + "".join(e + "\n" for e in edges))
