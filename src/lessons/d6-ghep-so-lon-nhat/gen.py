# Sinh dữ liệu GHEPSO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 100000
    a = [rng.choice([rng.randint(0, 10**9), rng.randint(0, 99), rng.choice([3, 30, 34, 303, 330, 9, 99, 989])]) for _ in range(n)]
else:
    n = rng.randint(1, 7)
    pool = [0, 0, 1, 3, 30, 34, 303, 330, 5, 9, 91, 98, 989, 12, 121, 10, 100]
    if rng.random() < 0.15:
        a = [0] * n
    else:
        a = [rng.choice(pool) if rng.random() < 0.7 else rng.randint(0, 1000) for _ in range(n)]
print(n)
print(*a)
