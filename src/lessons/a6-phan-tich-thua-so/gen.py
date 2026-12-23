# Sinh dữ liệu PHANTICH. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    q = 100000
    xs = [rng.randint(2, 10**6) for _ in range(q)]
    xs[0] = 10**6
else:
    q = rng.randint(1, 8)
    top = rng.choice([10, 100, 2000])
    xs = [rng.randint(2, top) for _ in range(q)]
    if rng.random() < 0.3:
        xs[0] = rng.choice([2, 4, 1024, 997, 1000, 2 * 3 * 5 * 7 * 11])
sys.stdout.write(f"{q}\n{' '.join(map(str, xs))}\n")
