# Sinh dữ liệu DIEMTHI. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, q, hi = 50000, 50000, 10**9
else:
    n, q, hi = rng.randint(1, 12), rng.randint(1, 8), rng.choice([10, 100])
a = [rng.randint(0, hi) for _ in range(n)]
print(n, q)
print(*a)
for _ in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if mode == "max" and rng.random() < 0.3:
        l, r = rng.randint(1, 100), rng.randint(n - 100, n)
    k = rng.choice(a) if rng.random() < 0.5 else rng.randint(0, hi)
    print(l, r, k)
