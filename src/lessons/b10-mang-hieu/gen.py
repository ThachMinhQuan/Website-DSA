# Sinh dữ liệu MANGHIEU. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = m = 500
    k = 100000
    hi = 10**9
else:
    n, m = rng.randint(1, 6), rng.randint(1, 6)
    k = rng.randint(1, 8)
    hi = rng.choice([1, 9, 10**9])
lines = [f"{n} {m} {k}"]
for t in range(k):
    r1, r2 = sorted((rng.randint(1, n), rng.randint(1, n)))
    c1, c2 = sorted((rng.randint(1, m), rng.randint(1, m)))
    v = rng.randint(-hi, hi)
    if mode == "max" and t % 2 == 0:
        r1, c1, r2, c2, v = 1, 1, n, m, hi
    lines.append(f"{r1} {c1} {r2} {c2} {v}")
sys.stdout.write("\n".join(lines) + "\n")
