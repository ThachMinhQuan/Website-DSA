# Sinh dữ liệu QUANDAO. Cách gọi: gen.py <seed> <small|max>
# Bộ lớn nhất có một đoạn nối thành dây (i, i+1) để cây sâu nếu không nén đường hay nối theo cỡ.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, q = 200000, 200000
else:
    n, q = rng.randint(1, 10), rng.randint(1, 14)
ops = []
for k in range(q):
    t = rng.randint(1, 2)
    if mode == "max" and k < n // 2:
        t, u, v = 1, k + 2 if k + 2 <= n else 1, k + 1  # nối dây
    else:
        u, v = rng.randint(1, n), rng.randint(1, n)
    ops.append(f"{t} {u} {v}")
print(n, q)
print("\n".join(ops))
