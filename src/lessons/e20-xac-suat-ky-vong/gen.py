# Sinh dữ liệu KYVONG. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, k = 1000000, 100
else:
    n, k = rng.randint(1, 40), rng.randint(1, 8)
print(n, k)
