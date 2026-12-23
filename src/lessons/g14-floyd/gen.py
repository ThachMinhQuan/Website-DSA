# Sinh dữ liệu DULICH. Cách gọi: gen.py <seed> <small|max>
# Đồ thị có hướng, không khuyên, không cạnh lặp. Trọng số w = gốc + p[u] - p[v] với gốc ≥ 0:
# có thể âm nhưng mọi chu trình có tổng ≥ 0 (thế năng p triệt tiêu quanh vòng).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m, q = 150, 20000, 100000
    base, pot = 500000, 400000
else:
    n = rng.randint(1, 6)
    m = rng.randint(0, min(12, n * (n - 1)))
    q = rng.randint(1, 6)
    base, pot = 9, 5
p = [0] + [rng.randint(0, pot) for _ in range(n)]
used = set()
edges = []
while len(edges) < m:
    u, v = rng.randint(1, n), rng.randint(1, n)
    if u != v and (u, v) not in used:
        used.add((u, v))
        edges.append((u, v, rng.randint(0, base) + p[u] - p[v]))
print(n, len(edges))
print("\n".join(f"{u} {v} {w}" for u, v, w in edges))
print(q)
print("\n".join(f"{rng.randint(1, n)} {rng.randint(1, n)}" for _ in range(q)))
