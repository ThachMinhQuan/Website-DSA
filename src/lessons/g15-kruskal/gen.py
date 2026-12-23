# Sinh dữ liệu KEODIEN. Cách gọi: gen.py <seed> <small|max>
# Đồ thị vô hướng, không khuyên, không cạnh lặp; bộ nhỏ có nhiều chi phí trùng nhau.
# Bộ max: n = m = 2·10^5 có một cây ngẫu nhiên bên trong (luôn liên thông), chi phí tới 10^9.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m, wmax = 200000, 200000, 10**9
else:
    n = rng.randint(1, 7)
    m = rng.randint(0, min(11, n * (n - 1) // 2))
    wmax = 6
edges = set()
if mode == "max":
    for v in range(2, n + 1):
        u = rng.randint(1, v - 1)
        edges.add((u, v))
while len(edges) < m:
    u, v = rng.randint(1, n), rng.randint(1, n)
    if u != v:
        edges.add((min(u, v), max(u, v)))
edges = list(edges)
rng.shuffle(edges)
print(n, len(edges))
print("\n".join(f"{u} {v} {rng.randint(1, wmax)}" for u, v in edges))
