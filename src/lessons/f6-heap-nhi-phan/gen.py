# Sinh dữ liệu UUTIEN. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    q, hi, kinds = 100000, 10**9, [1, 1, 1, 2, 2, 3]
else:
    q, hi, kinds = rng.randint(1, 16), rng.choice([5, 50, 10**9]), [1, 1, 2, 3]
ops = []
for _ in range(q):
    t = rng.choice(kinds)
    ops.append(f"1 {rng.randint(-hi, hi)}" if t == 1 else str(t))
print(q)
print("\n".join(ops))
