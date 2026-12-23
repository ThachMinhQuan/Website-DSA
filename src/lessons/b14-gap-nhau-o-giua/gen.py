# Sinh dữ liệu CHIADOI. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 36
    a = [rng.randint(1, 10**9) for _ in range(n)]
    S = sum(a) // 2
else:
    n = rng.randint(1, 12)
    hi = rng.choice([3, 20, 10**9])
    a = [rng.randint(1, hi) for _ in range(n)]
    S = rng.randint(0, sum(a))
sys.stdout.write(f"{n} {S}\n{' '.join(map(str, a))}\n")
