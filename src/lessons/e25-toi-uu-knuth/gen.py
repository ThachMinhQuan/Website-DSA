# Sinh dữ liệu XEGO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    m, L = 1000, 10**9
else:
    L = rng.choice([rng.randint(2, 20), rng.randint(2, 1000), rng.randint(2, 10**9)])
    m = rng.randint(0, min(12, L - 1))
cuts = rng.sample(range(1, L), m)
print(L, m)
print(*cuts)
