# Sinh dữ liệu GUONG. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: xâu ≤ 14 ký tự trên bảng chữ nhỏ, hay ghép đoạn đối xứng để có nhiều tâm lồng nhau.
# Bộ max: n = 10^5 toàn chữ a (số đoạn đối xứng n(n+1)/2 ≈ 5·10^9, cần long long).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    s = "a" * 100000
else:
    alpha = rng.choice(["ab", "abc"])
    n = rng.randint(1, 14)
    if rng.random() < 0.6:
        half = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 5)))
        mid = rng.choice(["", rng.choice(alpha)])
        core = half + mid + half[::-1]
        left = "".join(rng.choice(alpha) for _ in range(rng.randint(0, 3)))
        right = "".join(rng.choice(alpha) for _ in range(rng.randint(0, 3)))
        s = (left + core + right)[:14]
    else:
        s = "".join(rng.choice(alpha) for _ in range(n))
print(s)
