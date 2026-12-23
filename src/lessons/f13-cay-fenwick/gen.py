# Sinh dữ liệu QUYLOP. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, q, hi = 100000, 100000, 10**9
else:
    n, q, hi = rng.randint(1, 16), rng.randint(1, 10), rng.choice([9, 1000])
print(n, q)
print(*[rng.randint(-hi, hi) for _ in range(n)])
for k in range(q):
    # đề bảo đảm có ít nhất một câu hỏi: thao tác cuối luôn là câu hỏi
    if k < q - 1 and rng.random() < 0.5:
        print(1, rng.randint(1, n), rng.randint(-hi, hi))
    else:
        l = rng.randint(1, n)
        print(2, l, rng.randint(l, n))
