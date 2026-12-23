# Sinh dữ liệu TUI. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, W = 100, 100000
    items = [(rng.randint(1, 100000), rng.randint(0, 10**9)) for _ in range(n)]
else:
    n = rng.randint(1, 10)
    W = rng.randint(1, 25)
    items = [(rng.randint(1, 12), rng.randint(0, 20)) for _ in range(n)]
sys.stdout.write(f"{n} {W}\n" + "\n".join(f"{a} {b}" for a, b in items) + "\n")
