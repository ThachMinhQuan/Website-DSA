# Sinh dữ liệu BAOHAM. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    N = 10**18
    a = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
else:
    N = rng.randint(1, 20000)
    k = rng.randint(1, 8)
    pool = [1, 2, 3, 4, 5, 6, 7, 10, 12, 15, 30, 97, rng.randint(1, 50), rng.randint(1, N), N, N + 5]
    a = [rng.choice(pool) for _ in range(k)]
sys.stdout.write(f"{N} {len(a)}\n{' '.join(map(str, a))}\n")
