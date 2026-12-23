# Sinh dữ liệu DUONGMON. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, q, hi = 200000, 200000, 10**9
else:
    n, q, hi = rng.randint(1, 17), rng.randint(1, 8), rng.choice([9, 100])
a = [rng.randint(0, hi) for _ in range(n)]
print(n, q)
print(*a)
for _ in range(q):
    if mode == "max" and rng.random() < 0.5:
        l = rng.randint(1, 1000)
        r = rng.randint(n - 1000, n)  # đoạn dài
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(l, r)
