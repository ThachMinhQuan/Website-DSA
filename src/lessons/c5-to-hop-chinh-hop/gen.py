# Sinh dữ liệu TOHOP. Cách gọi: gen.py <seed> <small|max>
# Bảo đảm số cấu hình không quá 10^5.
import random
import sys
from math import comb, perm

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def count(n, k, t):
    return {1: comb(n, k), 2: comb(n + k - 1, k), 3: perm(n, k), 4: n ** k}[t]


if mode == "max":
    n, k, t = 10, 5, 4  # 10^5 cấu hình
else:
    while True:
        n = rng.randint(1, 8)
        k = rng.randint(1, n)
        t = rng.randint(1, 4)
        if count(n, k, t) <= 3000:
            break
print(n, k, t)
