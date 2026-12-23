# Sinh dữ liệu BETAC. Cách gọi: gen.py <seed> <small|max>
# Đồ thị có hướng, không khuyên, không cạnh lặp. Một nửa bộ nhỏ là DAG (không vòng).
# Bộ max là DAG có một đường dài n đỉnh: DFS phải đi hết mà không dừng sớm.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m = 200000, 200000
else:
    n = rng.randint(1, 7)
    m = rng.randint(0, min(10, n * (n - 1)))
perm = list(range(1, n + 1))
rng.shuffle(perm)
rank = {v: i for i, v in enumerate(perm)}
dag = mode == "max" or rng.random() < 0.5
edges = set()
if mode == "max":
    for i in range(n - 1):
        edges.add((perm[i], perm[i + 1]))
limit = n * (n - 1) // 2 if dag else n * (n - 1)
m = min(m, limit)
while len(edges) < m:
    u, v = rng.randint(1, n), rng.randint(1, n)
    if u == v:
        continue
    if dag and rank[u] > rank[v]:
        u, v = v, u
    edges.add((u, v))
edges = list(edges)
rng.shuffle(edges)
print(n, len(edges))
print("\n".join(f"{u} {v}" for u, v in edges))
