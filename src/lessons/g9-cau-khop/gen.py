# Sinh dữ liệu MANGCAP. Cách gọi: gen.py <seed> <small|max>
# Đồ thị vô hướng, không khuyên, không cạnh lặp. Bộ nhỏ thưa (nhiều cầu, nhiều khớp).
# Bộ max: một đường dài n đỉnh (DFS sâu nhất) cộng thêm cạnh ngẫu nhiên.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m = 100000, 100000
else:
    n = rng.randint(1, 8)
    m = rng.randint(0, min(10, n * (n - 1) // 2))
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
print(n, len(edges))
print("\n".join(f"{u} {v}" if rng.random() < 0.5 else f"{v} {u}" for u, v in edges))
