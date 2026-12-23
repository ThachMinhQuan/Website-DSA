# Sinh dữ liệu CONGDON. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = m = 500
    q = 100000
    hi = 10**9
else:
    n, m = rng.randint(1, 6), rng.randint(1, 6)
    q = rng.randint(1, 8)
    hi = rng.choice([1, 9, 10**9])
lines = [f"{n} {m} {q}"]
for _ in range(n):
    lines.append(" ".join(str(rng.randint(-hi, hi)) for _ in range(m)))
for _ in range(q):
    r1, r2 = sorted((rng.randint(1, n), rng.randint(1, n)))
    c1, c2 = sorted((rng.randint(1, m), rng.randint(1, m)))
    if mode == "max" and _ == 0:
        r1, c1, r2, c2 = 1, 1, n, m
    lines.append(f"{r1} {c1} {r2} {c2}")
sys.stdout.write("\n".join(lines) + "\n")
