# Sinh dữ liệu GIAOLO. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: q ≤ 8, toạ độ trong [−3, 3] (rất hay thẳng hàng, chạm đầu mút, chồng nhau). Mỗi đoạn có hai đầu khác nhau.
# Bộ max: q = 10^5, toạ độ ±10^9; một phần đoạn được dựng thẳng hàng hoặc chung đầu mút.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
M = 10 ** 9 if mode == "max" else 3


def pt():
    return (rng.randint(-M, M), rng.randint(-M, M))


def seg():
    a = pt()
    while True:
        b = pt()
        if b != a:
            return a, b


def one():
    A, B = seg()
    r = rng.random()
    if mode == "max" and r < 0.3:  # cả bốn điểm trên một đường: A + t·d với d nhỏ
        d = (0, 0)
        while d == (0, 0):
            d = (rng.randint(-1000, 1000), rng.randint(-1000, 1000))
        L = M - 10 ** 7
        A = (rng.randint(-L, L), rng.randint(-L, L))
        ts = [rng.randint(-5000, 5000) for _ in range(3)]
        if ts[0] != 0 and ts[1] != ts[2]:
            B = (A[0] + d[0] * ts[0], A[1] + d[1] * ts[0])
            C = (A[0] + d[0] * ts[1], A[1] + d[1] * ts[1])
            D = (A[0] + d[0] * ts[2], A[1] + d[1] * ts[2])
            return A, B, C, D
    if mode == "max" and r < 0.45:  # chung đầu mút
        C = rng.choice([A, B])
        while True:
            D = pt()
            if D != C:
                return A, B, C, D
    C, D = seg()
    return A, B, C, D


q = 100000 if mode == "max" else rng.randint(1, 8)
lines = [str(q)]
for _ in range(q):
    A, B, C, D = one()
    lines.append(" ".join(map(str, A + B + C + D)))
print("\n".join(lines))
