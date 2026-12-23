# Sinh dữ liệu TIMKIEM. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = q = 200000
    a = sorted(rng.randint(-10**9, 10**9) for _ in range(n))
    xs = [rng.choice(a) if rng.random() < 0.5 else rng.randint(-10**9, 10**9) for _ in range(q)]
else:
    n = rng.randint(1, 12)
    q = rng.randint(1, 8)
    span = rng.choice([3, 6, 15])
    a = sorted(rng.randint(-span, span) for _ in range(n))
    xs = [rng.randint(-span - 2, span + 2) for _ in range(q)]
sys.stdout.write(f"{n} {q}\n{' '.join(map(str, a))}\n{' '.join(map(str, xs))}\n")
