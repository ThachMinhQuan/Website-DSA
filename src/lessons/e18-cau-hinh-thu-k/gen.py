# Sinh dữ liệu THUK. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, k = 85, 123456789012345678
else:
    n = rng.randint(1, 12)
    total = 1
    a, b = 1, 2
    for _ in range(n - 1):
        a, b = b, a + b
    total = b
    k = rng.randint(1, total + 2)
print(n, k)
