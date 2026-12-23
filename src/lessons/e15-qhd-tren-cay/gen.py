# Sinh dữ liệu TIEC (cây ngẫu nhiên, đánh số lại ngẫu nhiên). Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, hi = 200000, 10**9
else:
    n, hi = rng.randint(1, 11), rng.choice([5, 20])
label = list(range(1, n + 1))
rng.shuffle(label)
edges = []
for i in range(1, n):
    # max: nửa đầu là một đường dài (kiểm tra không đệ quy), nửa sau ngẫu nhiên
    p = i - 1 if (mode == "max" and i < n // 2) else rng.randint(0, i - 1)
    edges.append((label[p], label[i]))
rng.shuffle(edges)
print(n)
print(*[rng.randint(1, hi) for _ in range(n)])
for u, v in edges:
    print(u, v)
