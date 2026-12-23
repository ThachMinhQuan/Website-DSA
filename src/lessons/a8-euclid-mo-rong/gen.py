# Sinh dữ liệu NGHICHDAO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
pairs = []
if mode == "max":
    for _ in range(200000):
        pairs.append((rng.randint(0, 10**9), rng.choice([10**9 + 7, 998244353, rng.randint(2, 10**9)])))
else:
    for _ in range(rng.randint(1, 8)):
        m = rng.choice([2, 7, 10, 12, 97, rng.randint(2, 5000)])
        a = rng.choice([0, 1, m - 1, rng.randint(0, 3 * m), rng.randint(0, 10**9)])
        pairs.append((a, m))
lines = [str(len(pairs))] + [f"{a} {m}" for a, m in pairs]
sys.stdout.write("\n".join(lines) + "\n")
