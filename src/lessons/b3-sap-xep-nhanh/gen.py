# Sinh dữ liệu SAPNHANH. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 100000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
    k = n // 2
else:
    n = rng.randint(1, 30)
    hi = rng.choice([0, 1, 3, 20, 10**9])
    a = [rng.randint(-hi, hi) for _ in range(n)]
    r = rng.random()
    if r < 0.15:
        a.sort()
    elif r < 0.3:
        a.sort(reverse=True)
    k = rng.randint(1, n)
sys.stdout.write(f"{n} {k}\n{' '.join(map(str, a))}\n")
