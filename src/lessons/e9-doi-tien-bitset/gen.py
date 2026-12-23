# Sinh dữ liệu DOITIEN2. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, S = 100, 50000
    a = [rng.randint(1, 10000) for _ in range(n)]
    a[0], a[1] = 1, 2  # có mệnh giá nhỏ để số cách rất lớn (kiểm tra modulo)
else:
    n, S = rng.randint(1, 7), rng.randint(1, 30)
    a = [rng.randint(1, 12) for _ in range(n)]
print(n, S)
print(*a)
