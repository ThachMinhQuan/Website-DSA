# Sinh dữ liệu VUNDONG. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
else:
    n = rng.randint(1, 25)
    hi = rng.choice([1, 3, 20, 10**9])
    a = [rng.randint(-hi, hi) for _ in range(n)]
    if rng.random() < 0.25:
        a.sort(reverse=rng.random() < 0.5)
sys.stdout.write(f"{n}\n{' '.join(map(str, a))}\n")
