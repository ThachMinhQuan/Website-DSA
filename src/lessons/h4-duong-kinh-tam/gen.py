# Sinh dữ liệu XAYTRAM. Cách gọi: gen.py <seed> <small|max>
# Cây ngẫu nhiên nhãn xáo; bộ nhỏ đôi khi là đường thẳng (hai tâm) hoặc hình sao.
# Bộ max: n = 10^5, cây dài pha nhánh (đường kính lớn).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

n = 100000 if mode == "max" else rng.randint(1, 10)
kind = rng.random()
lab = list(range(1, n + 1))
rng.shuffle(lab)
edges = []
for i in range(2, n + 1):
    if mode == "max":
        p = i - 1 if rng.random() < 0.8 else rng.randint(1, i - 1)
    elif kind < 0.2:
        p = i - 1  # đường thẳng
    elif kind < 0.3:
        p = 1  # hình sao
    else:
        p = rng.randint(1, i - 1)
    edges.append((lab[p - 1], lab[i - 1]))
rng.shuffle(edges)
print(n)
for u, v in edges:
    print(u, v) if rng.random() < 0.5 else print(v, u)
