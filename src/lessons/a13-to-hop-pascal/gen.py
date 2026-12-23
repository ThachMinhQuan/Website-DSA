# Sinh dữ liệu TOHOP. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
lines = []
if mode == "max":
    q = 200000
    lines.append("1000000 500000")
    for _ in range(q - 1):
        n = rng.randint(0, 10**6)
        lines.append(f"{n} {rng.randint(0, n)}")
else:
    q = rng.randint(1, 8)
    for _ in range(q):
        n = rng.choice([0, 1, rng.randint(0, 30), rng.randint(0, 3000), rng.randint(2000, 20000)])
        k = rng.choice([0, n, rng.randint(0, n), n // 2])
        lines.append(f"{n} {k}")
sys.stdout.write(f"{len(lines)}\n" + "\n".join(lines) + "\n")
