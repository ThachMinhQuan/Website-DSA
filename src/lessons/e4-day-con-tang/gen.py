# Sinh dữ liệu LIS. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
else:
    n = rng.randint(1, 40)
    r = rng.choice([3, 10, 1000])
    a = [rng.randint(-r, r) for _ in range(n)]
    if rng.random() < 0.2:
        a.sort(reverse=rng.random() < 0.5)
print(n)
print(*a)
