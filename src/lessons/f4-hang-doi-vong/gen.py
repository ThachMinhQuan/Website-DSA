# Sinh dữ liệu HANGVONG. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    K, q = 1000, 200000
else:
    K, q = rng.randint(1, 6), rng.randint(1, 16)
ops = []
for _ in range(q):
    t = rng.choice([1, 1, 2, 3, 3, 4]) if mode == "max" else rng.randint(1, 4)
    if t <= 2:
        ops.append(f"{t} {rng.randint(-10**9, 10**9)}")
    else:
        ops.append(str(t))
print(K, q)
print("\n".join(ops))
