# Sinh dữ liệu CAUTHANG. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, k = 100000, 10
    a = rng.sample(range(1, 101), k)
else:
    n = rng.randint(1, 18)
    k = rng.randint(1, 3)
    a = rng.sample(range(1, 7), k)
print(n, k)
print(*a)
