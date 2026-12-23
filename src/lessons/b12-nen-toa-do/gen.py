# Sinh dữ liệu NENTOADO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    hi = 10**9
else:
    n = rng.randint(1, 8)
    hi = rng.choice([5, 30, 10**9])
lines = [str(n)]
for _ in range(n):
    l, r = sorted((rng.randint(0, hi), rng.randint(0, hi)))
    lines.append(f"{l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
