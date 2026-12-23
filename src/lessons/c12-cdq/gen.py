# Sinh dữ liệu CDQ. Cách gọi: gen.py <seed> <small|max> [n]
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = int(sys.argv[3]) if len(sys.argv) > 3 else 40000
    lim = 10**9
else:
    n = rng.randint(1, 60)
    lim = rng.choice([3, 10, 10**9])  # giá trị nhỏ: nhiều số bằng nhau
print(n)
for _ in range(n):
    print(rng.randint(1, lim), rng.randint(1, lim))
