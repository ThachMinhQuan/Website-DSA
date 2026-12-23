# Sinh dữ liệu ONGNUOC. Cách gọi: gen.py <seed> <small|max>
# Cây ngẫu nhiên có nhãn xáo, độ dài ống 1..W. Bộ max: n = q = 5·10^4, W = 10^9, cây dài pha nhánh.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

if mode == "max":
    n, q, W = 50000, 50000, 10 ** 9
else:
    n, q, W = rng.randint(1, 10), rng.randint(1, 8), rng.choice([9, 10 ** 9])

lab = list(range(1, n + 1))
rng.shuffle(lab)
edges = []
for i in range(2, n + 1):
    p = i - 1 if (mode == "max" and rng.random() < 0.7) else rng.randint(1, i - 1)
    edges.append((lab[p - 1], lab[i - 1], rng.randint(1, W)))
rng.shuffle(edges)
print(n, q)
for u, v, w in edges:
    print(u, v, w) if rng.random() < 0.5 else print(v, u, w)
print("\n".join(f"{rng.randint(1, n)} {rng.randint(1, n)}" for _ in range(q)))
