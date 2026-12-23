# Sinh dữ liệu HOATDONG. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, lim = 200000, 10**9
else:
    n = rng.randint(1, 14)
    lim = rng.choice([8, 30, 10**9])  # giới hạn nhỏ: nhiều mốc trùng nhau
print(n)
for _ in range(n):
    s = rng.randint(0, lim - 1)
    e = rng.randint(s + 1, min(lim, s + max(1, lim // 3)))
    print(s, e)
