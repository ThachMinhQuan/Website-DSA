# Sinh dữ liệu TUIPHANSO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 100000
    items = [(rng.randint(1, 10000), rng.randint(1, 10000)) for _ in range(n)]
    cap = rng.randint(1, sum(w for _, w in items))
else:
    n = rng.randint(1, 9)
    hi = rng.choice([5, 12, 30])
    items = [(rng.randint(1, hi), rng.randint(1, hi)) for _ in range(n)]
    total = sum(w for _, w in items)
    cap = rng.randint(1, total + 5)
print(n, cap)
for v, w in items:
    print(v, w)
