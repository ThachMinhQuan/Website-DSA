# Sinh dữ liệu CONGTROI. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: f ngẫu nhiên, đôi khi là một hoán vị (toàn chu trình) hoặc có điểm tự trỏ.
# Bộ max: n = 2·10^5, một đuôi dài 10^5 đổ vào chu trình dài, cộng nhiều cây nhỏ treo vào.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

if mode == "max":
    n = 200000
    lab = list(range(1, n + 1))
    rng.shuffle(lab)
    f = [0] * (n + 1)
    cyc = 50000
    for i in range(cyc):  # chu trình
        f[lab[i]] = lab[(i + 1) % cyc]
    for i in range(cyc, cyc + 100000):  # đuôi dài
        f[lab[i]] = lab[i - 1]
    for i in range(cyc + 100000, n):  # cây nhỏ treo ngẫu nhiên
        f[lab[i]] = lab[rng.randint(0, i - 1)]
else:
    n = rng.randint(1, 10)
    kind = rng.random()
    if kind < 0.25:
        perm = list(range(1, n + 1))
        rng.shuffle(perm)
        f = [0] + perm
    else:
        f = [0] + [rng.randint(1, n) for _ in range(n)]
print(n)
print(" ".join(map(str, f[1:])))
