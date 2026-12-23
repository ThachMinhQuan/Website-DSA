# Sinh dữ liệu VUONCAY. Cách gọi: gen.py <seed> <small|max>
# Thao tác cuối luôn là câu hỏi (đề bảo đảm có ít nhất một câu hỏi).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m, q, hi = 500, 500, 20000, 10**9
else:
    n, m, q, hi = rng.randint(1, 8), rng.randint(1, 8), rng.randint(1, 8), rng.choice([9, 1000])
print(n, m, q)
for k in range(q):
    if k < q - 1 and rng.random() < 0.5:
        print(1, rng.randint(1, n), rng.randint(1, m), rng.randint(-hi, hi))
    else:
        x1, x2 = sorted((rng.randint(1, n), rng.randint(1, n)))
        y1, y2 = sorted((rng.randint(1, m), rng.randint(1, m)))
        if mode == "max" and rng.random() < 0.5:
            x1, y1, x2, y2 = rng.randint(1, 20), rng.randint(1, 20), rng.randint(n - 20, n), rng.randint(m - 20, m)
        print(2, x1, y1, x2, y2)
