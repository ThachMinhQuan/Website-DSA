# Sinh dữ liệu HAU. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, p = 12, 0.0
else:
    n = rng.randint(1, 7)
    p = rng.choice([0.0, 0.08, 0.2, 0.35])
rows = ["".join("#" if rng.random() < p else "." for _ in range(n)) for _ in range(n)]
sys.stdout.write(f"{n}\n" + "\n".join(rows) + "\n")
