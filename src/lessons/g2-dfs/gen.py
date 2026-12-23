# Sinh dữ liệu THAMHIEM. Cách gọi: gen.py <seed> <small|max>
# Đồ thị có hướng, không khuyên, không cạnh lặp. Bộ max có một đường dài n đỉnh (DFS sâu nhất).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m = 200000, 200000
else:
    n = rng.randint(1, 7)
    m = rng.randint(0, min(12, n * (n - 1)))
edges = set()
if mode == "max":
    perm = list(range(1, n + 1))
    rng.shuffle(perm)
    for i in range(n - 1):
        edges.add((perm[i], perm[i + 1]))
    m = n - 1 + 1000
while len(edges) < m:
    u, v = rng.randint(1, n), rng.randint(1, n)
    if u != v:
        edges.add((u, v))
edges = list(edges)
rng.shuffle(edges)
print(n, len(edges))
print("\n".join(f"{u} {v}" for u, v in edges))
