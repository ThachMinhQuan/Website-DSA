# Sinh dữ liệu CAMBIEN. Cách gọi: gen.py <seed> <small|max>
# Thao tác cuối luôn là câu hỏi.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    q, hi, xv = 50000, 10**9, 10**9
else:
    q, hi, xv = rng.randint(1, 10), rng.choice([10, 60, 10**9]), 20
print(q)
for j in range(q):
    if j == q - 1 or rng.random() < 0.5:
        l = rng.randint(1, hi)
        r = rng.randint(l, hi)
        if rng.random() < 0.2:
            l, r = 1, 10**9
        print(2, l, r)
    else:
        print(1, rng.randint(1, hi), rng.randint(-xv, xv))
