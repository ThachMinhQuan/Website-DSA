# Sinh dữ liệu MO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = q = 30000
    hi = 10**6
else:
    n = rng.randint(1, 15)
    q = rng.randint(1, 8)
    hi = rng.choice([1, 3, 10, 10**6])
a = [rng.randint(0, hi) for _ in range(n)]
lines = [f"{n} {q}", " ".join(map(str, a))]
for _ in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    lines.append(f"{l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
