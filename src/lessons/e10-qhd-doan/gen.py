# Sinh dữ liệu GOPDA. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 300
    a = [rng.randint(1, 1000000) for _ in range(n)]
else:
    n = rng.randint(1, 7)
    a = [rng.randint(1, 20) for _ in range(n)]
print(n)
print(*a)
