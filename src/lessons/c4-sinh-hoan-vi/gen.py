# Sinh dữ liệu HOANVI. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, k = 10, 100000
    p = list(range(1, n + 1))
else:
    n = rng.randint(1, 6)
    k = rng.randint(1, 30)
    p = list(range(1, n + 1))
    rng.shuffle(p)
    if rng.random() < 0.2:
        p.sort(reverse=True)
print(n, k)
print(" ".join(map(str, p)))
