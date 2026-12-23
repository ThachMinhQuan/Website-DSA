# Sinh dữ liệu TUISL. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, W = 50, 5000
    items = [(rng.randint(1, 300), rng.randint(1, 10000), rng.randint(1, 1000)) for _ in range(n)]
    items[0] = (7, 9999, 1000)  # loại "không giới hạn" (c*w >= W)
else:
    n, W = rng.randint(1, 4), rng.randint(1, 25)
    items = [(rng.randint(1, 8), rng.randint(1, 15), rng.randint(1, 6)) for _ in range(n)]
print(n, W)
for it in items:
    print(*it)
