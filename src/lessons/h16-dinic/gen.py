# Sinh dữ liệu BANGTHONG. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 7, cáp ngẫu nhiên (có thể song song), s ≠ t ngẫu nhiên.
# Bộ max: n = 1000, m = 10^4: lưới nhiều lớp (mỗi lớp 50 trạm) nối dày giữa hai lớp liền kề, băng thông
# lệch nhau mạnh, s ở lớp đầu, t ở lớp cuối: nhiều pha và nhiều đường mỗi pha.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
es = []
if mode == "max":
    n, m = 1000, 10000
    W = 50
    layers = [list(range(i * W + 1, (i + 1) * W + 1)) for i in range(n // W)]
    s, t = layers[0][0], layers[-1][-1]
    for a in layers[0]:
        if a != s:
            es.append((s, a, 10 ** 9))
    for b in layers[-1]:
        if b != t:
            es.append((b, t, 10 ** 9))
    while len(es) < m:
        i = rng.randint(0, len(layers) - 2)
        es.append((rng.choice(layers[i]), rng.choice(layers[i + 1]), rng.randint(1, 10 ** 6)))
else:
    n = rng.randint(2, 7)
    s, t = rng.sample(range(1, n + 1), 2)
    for _ in range(rng.randint(0, 12)):
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u != v:
            es.append((u, v, rng.randint(0, 10)))
rng.shuffle(es)
print(n, len(es), s, t)
for u, v, c in es:
    print(u, v, c)
