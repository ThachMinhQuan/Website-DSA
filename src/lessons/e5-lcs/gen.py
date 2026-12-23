# Sinh dữ liệu LCS. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = m = 2000
    alpha = "abcd"
else:
    n, m = rng.randint(1, 10), rng.randint(1, 10)
    alpha = rng.choice(["ab", "abc", "acgt", "abcdefghij"])
print("".join(rng.choice(alpha) for _ in range(n)))
print("".join(rng.choice(alpha) for _ in range(m)))
