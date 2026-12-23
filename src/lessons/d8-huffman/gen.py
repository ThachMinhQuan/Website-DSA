# Sinh dữ liệu HUFFMAN. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 100000
    f = [rng.randint(1, 10**9) for _ in range(n)]
else:
    n = rng.randint(1, 8)
    hi = rng.choice([3, 10, 50])
    f = [rng.randint(1, hi) for _ in range(n)]
print(n)
print(*f)
