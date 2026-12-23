# Sinh dữ liệu PHANCONG. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 7, chi phí 0..20 (nhiều ô bằng nhau). Bộ max: n = 150, a[i][j] ≈ 44 · i · j (tới 10^6)
# cộng nhiễu nhỏ: cách giao tốt nhất là "ngược chiều", mỗi thợ mới đều phải đảo đường dài và đổi thế vị nhiều lần.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 150
    a = [[44 * i * j + rng.randint(0, 9) for j in range(1, n + 1)] for i in range(1, n + 1)]
else:
    n = rng.randint(1, 7)
    hi = rng.choice([3, 20])
    a = [[rng.randint(0, hi) for _ in range(n)] for _ in range(n)]
print(n)
for row in a:
    print(*row)
