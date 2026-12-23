# Sinh dữ liệu TIMMAU. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: T dài ≤ 15 trên bảng chữ nhỏ (nhiều lần xuất hiện, chồng nhau), P dài ≤ 4, có lúc dài hơn T.
# Bộ max: trường hợp xấu nhất của cách trực tiếp: T = A…A (10^4), P = A…AC (100).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    t = "A" * 10000
    p = "A" * 99 + "C"
else:
    alpha = rng.choice(["AC", "ACG", "ACGT"])
    t = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 15)))
    if rng.random() < 0.5 and len(t) >= 2:
        a = rng.randint(0, len(t) - 1)
        p = t[a:a + rng.randint(1, 4)]
    else:
        p = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 4)))
print(t)
print(p)
