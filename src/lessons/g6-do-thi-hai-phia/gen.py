# Sinh dữ liệu CHIADOI. Cách gọi: gen.py <seed> <small|max>
# Khoảng một nửa số bộ nhỏ là đồ thị hai phía (chỉ nối hai nửa); còn lại ngẫu nhiên.
# Bộ max là đồ thị hai phía để BFS phải tô hết mọi đỉnh.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m = 200000, 200000
else:
    n = rng.randint(1, 8)
    m = rng.randint(0, min(10, n * (n - 1) // 2))
bip = mode == "max" or rng.random() < 0.5
side = [0] + [rng.randint(0, 1) for _ in range(n)]
edges = set()
tries = 0
while len(edges) < m and tries < 100000:
    tries += 1
    u, v = rng.randint(1, n), rng.randint(1, n)
    if u == v or (bip and side[u] == side[v]):
        continue
    edges.add((min(u, v), max(u, v)))
edges = list(edges)
rng.shuffle(edges)
print(n, len(edges))
print("\n".join(f"{u} {v}" for u, v in edges))
