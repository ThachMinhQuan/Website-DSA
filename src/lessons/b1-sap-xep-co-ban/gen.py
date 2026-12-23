# Sinh dữ liệu SAPXEP. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 1000
    a = sorted((rng.randint(-10**9, 10**9) for _ in range(n)), reverse=True)  # giảm dần: nhiều đổi chỗ nhất
else:
    n = rng.randint(1, 12)
    kind = rng.randint(0, 4)
    hi = rng.choice([3, 10, 10**9])
    a = [rng.randint(-hi, hi) for _ in range(n)]
    if kind == 1:
        a.sort()
    elif kind == 2:
        a.sort(reverse=True)
    elif kind == 3:
        a = [rng.randint(0, 1) for _ in range(n)]
sys.stdout.write(f"{n}\n{' '.join(map(str, a))}\n")
