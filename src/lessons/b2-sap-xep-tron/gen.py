# Sinh dữ liệu NGHICHTHE. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    a = list(range(n, 0, -1))  # giảm dần: n(n-1)/2 ≈ 2·10^10 nghịch thế, tràn int
else:
    n = rng.randint(1, 40)
    hi = rng.choice([1, 3, 20, 10**9])
    a = [rng.randint(-hi, hi) for _ in range(n)]
    if rng.random() < 0.2:
        a.sort(reverse=rng.random() < 0.5)
sys.stdout.write(f"{n}\n{' '.join(map(str, a))}\n")
