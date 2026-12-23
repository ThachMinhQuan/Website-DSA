# Sinh dữ liệu TIEPNUOC. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 7, ống ngẫu nhiên (có thể song song, ngược chiều, sức chứa 0). Bộ max: n = 200, m = 2000,
# đồ thị ba lớp 1 → A → B → n, giữa A và B dày đặc ống sức chứa khác nhau: cần rất nhiều đường tăng.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
es = []
if mode == "max":
    n = 200
    A = list(range(2, 101))
    B = list(range(101, 200))
    for a in A:
        es.append((1, a, 10 ** 6))
    for b in B:
        es.append((b, n, 10 ** 6))
    while len(es) < 2000:
        es.append((rng.choice(A), rng.choice(B), rng.randint(1, 10 ** 5)))
else:
    n = rng.randint(2, 7)
    for _ in range(rng.randint(0, 12)):
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u != v:
            es.append((u, v, rng.randint(0, 10)))
rng.shuffle(es)
print(n, len(es))
for u, v, c in es:
    print(u, v, c)
