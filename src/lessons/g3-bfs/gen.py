# Sinh dữ liệu TINDON. Cách gọi: gen.py <seed> <small|max>
# Đồ thị vô hướng, không khuyên, không cạnh lặp. Bộ max có dạng lưới các lớp để số đường đi rất lớn.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
edges = set()
if mode == "max":
    n, m = 200000, 200000
    # các lớp, mỗi lớp 4 đỉnh, nối đầy đủ giữa hai lớp liền nhau: số đường ~ 4^(n/4)
    w = 4
    for a in range(1, n - w + 1):
        layer = (a - 1) // w
        for j in range(w):
            b = (layer + 1) * w + j + 1
            if b <= n and len(edges) < m - 20000:
                edges.add((a, b))
    while len(edges) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u != v and (min(u, v), max(u, v)) not in edges:
            edges.add((min(u, v), max(u, v)))
    s = 1
else:
    n = rng.randint(1, 8)
    m = rng.randint(0, min(12, n * (n - 1) // 2))
    while len(edges) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u != v:
            edges.add((min(u, v), max(u, v)))
    s = rng.randint(1, n)
edges = list(edges)
rng.shuffle(edges)
print(n, len(edges), s)
print("\n".join(f"{u} {v}" if rng.random() < 0.5 else f"{v} {u}" for u, v in edges))
