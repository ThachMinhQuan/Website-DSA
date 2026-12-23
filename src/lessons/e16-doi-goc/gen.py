# Sinh dữ liệu DOIGOC (cây ngẫu nhiên, đánh số lại ngẫu nhiên). Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
n = 200000 if mode == "max" else rng.randint(1, 12)
label = list(range(1, n + 1))
rng.shuffle(label)
edges = []
for i in range(1, n):
    # max: nửa đầu là một đường dài, nửa sau ngẫu nhiên
    p = i - 1 if (mode == "max" and i < n // 2) else rng.randint(0, i - 1)
    edges.append((label[p], label[i]))
rng.shuffle(edges)
print(n)
for u, v in edges:
    print(u, v)
