# Sinh dữ liệu LUYTHUA. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
rows = []
if mode == "max":
    for _ in range(200000):
        rows.append((rng.randint(0, 10**18), rng.randint(10**17, 10**18), rng.choice([10**9 + 7, rng.randint(1, 10**9)])))
else:
    for _ in range(rng.randint(1, 8)):
        m = rng.choice([1, 2, 10, 13, 10**9 + 7, rng.randint(1, 10**9)])
        a = rng.choice([0, 1, 2, rng.randint(0, 100), rng.randint(0, 10**18)])
        b = rng.choice([0, 1, rng.randint(0, 2000), rng.randint(0, 10**18)])
        rows.append((a, b, m))
lines = [str(len(rows))] + [f"{a} {b} {m}" for a, b, m in rows]
sys.stdout.write("\n".join(lines) + "\n")
