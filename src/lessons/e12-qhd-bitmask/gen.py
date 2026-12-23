# Sinh dữ liệu DULICH (ma trận đối xứng). Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, hi = 16, 1000000
else:
    n, hi = rng.randint(2, 7), rng.choice([5, 20])
c = [[0] * n for _ in range(n)]
for i in range(n):
    for j in range(i + 1, n):
        c[i][j] = c[j][i] = rng.randint(1, hi)
print(n)
for row in c:
    print(*row)
