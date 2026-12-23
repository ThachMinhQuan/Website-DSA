# Sinh dữ liệu LATGACH. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    m, n, p = 10, 300, 0.0
else:
    m, n, p = rng.randint(1, 4), rng.randint(1, 5), rng.choice([0, 0.15, 0.3])
print(m, n)
for _ in range(m):
    print("".join("#" if rng.random() < p else "." for _ in range(n)))
