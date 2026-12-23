# Sinh dữ liệu CHOHANG. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 6, tuyến ngẫu nhiên (có thể song song, ngược chiều), sức chở ≤ 5, cước ≤ 9, K ≤ 12.
# Bộ max: n = 100, m = 1000: nhiều lớp, sức chở nhỏ so với K nên phải đi rất nhiều đường tăng khác nhau.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
es = []
if mode == "max":
    n, m = 100, 1000
    K = 10 ** 9
    mid = list(range(2, n))
    W = 14
    layers = [[1]] + [mid[i:i + W] for i in range(0, len(mid), W)] + [[n]]
    for a in layers[1]:
        es.append((1, a, rng.randint(50, 100), rng.randint(0, 1000)))
    for b in layers[-2]:
        es.append((b, n, rng.randint(50, 100), rng.randint(0, 1000)))
    while len(es) < m:
        i = rng.randint(1, len(layers) - 3)
        es.append((rng.choice(layers[i]), rng.choice(layers[i + 1]), rng.randint(1, 100), rng.randint(0, 1000)))
else:
    n = rng.randint(2, 6)
    K = rng.randint(1, 12)
    for _ in range(rng.randint(0, 10)):
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u != v:
            es.append((u, v, rng.randint(0, 5), rng.randint(0, 9)))
rng.shuffle(es)
print(n, len(es), K)
for e in es:
    print(*e)
