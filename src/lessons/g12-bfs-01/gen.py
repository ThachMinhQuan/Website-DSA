# Sinh dữ liệu THUPHI. Cách gọi: gen.py <seed> <small|max>
# Đồ thị vô hướng, phí 0 hoặc 1, không khuyên, không cạnh lặp. Bộ max có một đường dài qua mọi đỉnh.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m = 200000, 200000
else:
    n = rng.randint(1, 8)
    m = rng.randint(0, min(12, n * (n - 1) // 2))
edges = set()
if mode == "max":
    perm = list(range(1, n + 1))
    rng.shuffle(perm)
    for i in range(n - 1):
        a, b = perm[i], perm[i + 1]
        edges.add((min(a, b), max(a, b)))
while len(edges) < m:
    u, v = rng.randint(1, n), rng.randint(1, n)
    if u != v:
        edges.add((min(u, v), max(u, v)))
edges = list(edges)
rng.shuffle(edges)
s = rng.randint(1, n)
print(n, len(edges), s)
print("\n".join(f"{u} {v} {rng.randint(0, 1)}" for u, v in edges))
