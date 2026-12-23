# Sinh dữ liệu QUANDAO2. Cách gọi: gen.py <seed> <small|max>
# Đồ thị vô hướng, không khuyên, không cạnh lặp.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m = 200000, 150000
else:
    n = rng.randint(1, 8)
    m = rng.randint(0, min(9, n * (n - 1) // 2))
edges = set()
while len(edges) < m:
    u, v = rng.randint(1, n), rng.randint(1, n)
    if u != v:
        edges.add((min(u, v), max(u, v)))
edges = list(edges)
rng.shuffle(edges)
print(n, m)
print("\n".join(f"{u} {v}" for u, v in edges))
