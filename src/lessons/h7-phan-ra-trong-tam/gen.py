# Sinh dữ liệu CAPDEN. Cách gọi: gen.py <seed> <small|max>
# Cây ngẫu nhiên nhãn xáo, 1 <= K <= n. Bộ max: n = 5·10^4, cây dài pha nhánh (phân rã đủ log n tầng), K vừa phải.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

if mode == "max":
    n = 50000
    K = 300
else:
    n = rng.randint(1, 10)
    K = rng.randint(1, max(1, min(n, 5)))
lab = list(range(1, n + 1))
rng.shuffle(lab)
edges = []
for i in range(2, n + 1):
    if mode == "max":
        p = i - 1 if rng.random() < 0.85 else rng.randint(1, i - 1)
    else:
        p = rng.randint(1, i - 1) if rng.random() < 0.6 else i - 1
    edges.append((lab[p - 1], lab[i - 1]))
rng.shuffle(edges)
print(n, K)
for u, v in edges:
    print(u, v) if rng.random() < 0.5 else print(v, u)
