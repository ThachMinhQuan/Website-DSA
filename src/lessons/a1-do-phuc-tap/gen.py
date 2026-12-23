# Sinh dữ liệu TONGCAP. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 200000
    a = [rng.randint(0, 1000) for _ in range(n)]
    S = 1000
else:
    n = rng.randint(1, 12)
    span = rng.choice([3, 8, 20])
    if rng.random() < 0.15:
        span = 1000000  # có lúc dùng giá trị lớn để thử biên MAXV
    a = [rng.randint(0, span) for _ in range(n)]
    S = rng.randint(0, 2 * span) if rng.random() < 0.8 else rng.choice([0, 2 * span, 2000000])
sys.stdout.write(f"{n} {S}\n{' '.join(map(str, a))}\n")
