# Sinh dữ liệu VEXE. Cách gọi: gen.py <seed> <small|max>
# Đồ thị vô hướng không khuyên, không cạnh lặp, giá 1..W. Bộ nhỏ đôi khi không liên thông (đáp án −1).
# Bộ max: n = 10^4, m = 2·10^4, K = 10: một đường dài qua mọi đỉnh (đắt) cộng cạnh tắt ngẫu nhiên.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

if mode == "max":
    n, m, K, W = 10000, 20000, 10, 10 ** 6
else:
    n = rng.randint(1, 7)
    m = rng.randint(max(0, n - 2), n * (n - 1) // 2)
    K, W = rng.randint(0, 3), rng.choice([9, 1000])
used = set()
edges = []
if mode == "max":
    perm = list(range(2, n))
    rng.shuffle(perm)
    chain = [1] + perm + [n]
    for i in range(n - 1):
        a, b = chain[i], chain[i + 1]
        used.add((min(a, b), max(a, b)))
        edges.append((a, b, rng.randint(W // 2, W)))
while len(edges) < m:
    u, v = rng.randint(1, n), rng.randint(1, n)
    if u == v or (min(u, v), max(u, v)) in used:
        continue
    used.add((min(u, v), max(u, v)))
    edges.append((u, v, rng.randint(1, W)))
rng.shuffle(edges)
print(n, len(edges), K)
for u, v, w in edges:
    print(u, v, w)
