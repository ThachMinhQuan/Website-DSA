# Sinh dữ liệu SODIEM. Cách gọi: gen.py <seed> <small|max>
# Phiên bản v luôn đã tồn tại; thao tác cuối luôn là câu hỏi.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, q, hi = 50000, 50000, 10**9
else:
    n, q, hi = rng.randint(1, 8), rng.randint(1, 10), 20
print(n, q)
print(*[rng.randint(-hi, hi) for _ in range(n)])
versions = 1
for k in range(q):
    t = rng.randint(1, 2) if k < q - 1 else 2
    v = rng.randrange(versions) if rng.random() < 0.5 else versions - 1
    if t == 1:
        print(1, v, rng.randint(1, n), rng.randint(-hi, hi))
        versions += 1
    else:
        l = rng.randint(1, n)
        print(2, v, l, rng.randint(l, n))
