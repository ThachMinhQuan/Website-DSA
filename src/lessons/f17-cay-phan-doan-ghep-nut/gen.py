# Sinh dữ liệu LAILO. Cách gọi: gen.py <seed> <small|max>
# Thao tác cuối luôn là câu hỏi (đề bảo đảm có ít nhất một câu hỏi). Có bộ toàn số âm.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, q, hi = 50000, 50000, 10**9
else:
    n, q, hi = rng.randint(1, 12), rng.randint(1, 8), rng.choice([9, 1000])
allneg = mode == "small" and seed % 7 == 0
gen = (lambda: rng.randint(-hi, -1)) if allneg else (lambda: rng.randint(-hi, hi))
print(n, q)
print(*[gen() for _ in range(n)])
for k in range(q):
    if k < q - 1 and rng.random() < 0.5:
        print(1, rng.randint(1, n), gen())
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
        if mode == "max" and rng.random() < 0.3:
            l, r = rng.randint(1, 100), rng.randint(n - 100, n)
        print(2, l, r)
