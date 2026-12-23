# Sinh dữ liệu HOPNHOM. Cách gọi: gen.py <seed> <small|max>
# Cây ngẫu nhiên nhãn xáo; mỗi câu hỏi k đỉnh khoá khác nhau. Tổng k <= 10^5.
# Bộ max: n = 5·10^4, cây dài pha nhánh; 1000 câu hỏi mỗi câu 100 đỉnh khoá.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

if mode == "max":
    n, q = 50000, 1000
else:
    n, q = rng.randint(1, 12), rng.randint(1, 5)
lab = list(range(1, n + 1))
rng.shuffle(lab)
edges = []
for i in range(2, n + 1):
    if mode == "max":
        p = i - 1 if rng.random() < 0.7 else rng.randint(1, i - 1)
    else:
        p = rng.randint(1, i - 1)
    edges.append((lab[p - 1], lab[i - 1]))
rng.shuffle(edges)
print(n, q)
for u, v in edges:
    print(u, v) if rng.random() < 0.5 else print(v, u)
for _ in range(q):
    k = 100 if mode == "max" else rng.randint(1, n)
    keys = rng.sample(range(1, n + 1), k)
    print(k, *keys)
