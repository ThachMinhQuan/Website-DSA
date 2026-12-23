# Sinh dữ liệu MADITUAN. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    print("10 1 2")
else:
    n = rng.choice([1, 2, 3, 4, 5, 5, 5, 6])
    print(n, rng.randint(1, n), rng.randint(1, n))
