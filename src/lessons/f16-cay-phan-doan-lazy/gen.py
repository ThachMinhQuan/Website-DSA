# Sinh dữ liệu BACTHANG. Cách gọi: gen.py <seed> <small|max>
# Thao tác cuối luôn là câu hỏi (đề bảo đảm có ít nhất một câu hỏi).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, q, hi, hx = 50000, 50000, 10**9, 10**4
else:
    n, q = rng.randint(1, 12), rng.randint(1, 8)
    hi = hx = rng.choice([9, 1000])
print(n, q)
print(*[rng.randint(-hi, hi) for _ in range(n)])
for k in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if mode == "max" and rng.random() < 0.3:
        l, r = rng.randint(1, 100), rng.randint(n - 100, n)
    if k < q - 1 and rng.random() < 0.5:
        print(1, l, r, rng.randint(-hx, hx))
    else:
        print(2, l, r)
