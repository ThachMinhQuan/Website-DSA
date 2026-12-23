# Sinh dữ liệu SANGDOAN. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    R = 10**12
    L = R - 10**6
else:
    kind = rng.randint(0, 3)
    if kind == 0:
        L = rng.randint(1, 50)
        R = L + rng.randint(0, 60)
    elif kind == 1:
        L = 1
        R = rng.randint(1, 200)
    elif kind == 2:
        L = rng.randint(1, 10**8)
        R = L + rng.randint(0, 200)
    else:
        p = rng.choice([97, 101, 997, 1009, 9973])
        L = p * p - rng.randint(0, 20)  # đoạn chứa p*p: thử điểm bắt đầu gạch
        R = p * p + rng.randint(0, 20)
sys.stdout.write(f"{L} {R}\n")
