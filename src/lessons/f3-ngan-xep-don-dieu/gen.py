# Sinh dữ liệu BIEUDO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 500000
    # dãy nhấp nhô quanh một xu hướng tăng rồi giảm để ngăn xếp vừa dài vừa bị lấy ra nhiều
    h = [min(10**9, max(0, (i if i < n // 2 else n - i) * 3000 + rng.randint(-10**8, 10**8))) for i in range(n)]
else:
    n = rng.randint(1, 14)
    hi = rng.choice([3, 10, 10**9])
    h = [rng.randint(0, hi) for _ in range(n)]
print(n)
print(*h)
