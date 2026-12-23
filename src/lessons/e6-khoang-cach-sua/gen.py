# Sinh dữ liệu SUAXAU. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = m = 2000
    alpha = "abcdefgh"
else:
    n, m = rng.randint(1, 5), rng.randint(1, 5)
    alpha = rng.choice(["ab", "abc"])
print("".join(rng.choice(alpha) for _ in range(n)))
print("".join(rng.choice(alpha) for _ in range(m)))
