# Sinh dữ liệu CHANDICH. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 7, tuyến ngẫu nhiên (có thể song song, ngược chiều), chi phí 1..10.
# Bộ max: n = 500, m = 5000: nhiều lớp, tuyến dày giữa hai lớp liền kề và một ít tuyến nhảy cóc ngược.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
es = []
if mode == "max":
    n, m = 500, 5000
    W = 25
    mid = list(range(2, n))
    layers = [[1]] + [mid[i:i + W] for i in range(0, len(mid), W)] + [[n]]
    for a in layers[1]:
        es.append((1, a, rng.randint(10 ** 8, 10 ** 9)))
    for b in layers[-2]:
        es.append((b, n, rng.randint(10 ** 8, 10 ** 9)))
    while len(es) < m:
        i = rng.randint(1, len(layers) - 3)
        if rng.random() < 0.9:
            es.append((rng.choice(layers[i]), rng.choice(layers[i + 1]), rng.randint(1, 10 ** 6)))
        else:
            es.append((rng.choice(layers[i + 1]), rng.choice(layers[i]), rng.randint(1, 10 ** 6)))
else:
    n = rng.randint(2, 7)
    for _ in range(rng.randint(0, 12)):
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u != v:
            es.append((u, v, rng.randint(1, 10)))
rng.shuffle(es)
print(n, len(es))
for u, v, c in es:
    print(u, v, c)
