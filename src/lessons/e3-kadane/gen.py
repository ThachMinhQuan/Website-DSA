# Sinh dữ liệu KADANE. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
else:
    n = rng.randint(1, 30)
    r = rng.choice([3, 10, 100])
    shift = rng.choice([0, 0, -r // 2, r // 3])
    a = [rng.randint(-r, r) + shift for _ in range(n)]
print(n)
print(*a)
