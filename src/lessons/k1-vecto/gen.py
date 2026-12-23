# Sinh dữ liệu QUANSAT. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: q ≤ 6, toạ độ trong [−5, 5], có cả bộ vuông góc, thẳng hàng. B ≠ A, C ≠ A.
# Bộ max: q = 10^5, toạ độ ±10^9, có các góc cực trị làm tích chạm 8·10^18.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
M = 10 ** 9 if mode == "max" else 5


def pt():
    return rng.randint(-M, M), rng.randint(-M, M)


def one():
    a = pt()
    kind = rng.randint(0, 5)
    while True:
        b = pt()
        if b != a:
            break
    ux, uy = b[0] - a[0], b[1] - a[1]
    if kind == 0:  # C trên đường vuông góc với AB tại A (nếu còn trong khung)
        t = rng.choice([1, -1])
        c = (a[0] - uy * t, a[1] + ux * t)
        if max(abs(c[0]), abs(c[1])) <= M and c != a:
            return a, b, c
    if kind == 1:  # C thẳng hàng với A, B
        t = rng.choice([2, -1, 1])
        c = (a[0] + ux * t, a[1] + uy * t)
        if max(abs(c[0]), abs(c[1])) <= M and c != a:
            return a, b, c
    if kind == 2 and mode == "max":  # góc cực trị
        s = rng.choice([1, -1])
        return (-M * s, -M * s), (M * s, M * s), (M * s, rng.choice([M * s, -M * s]))
    while True:
        c = pt()
        if c != a:
            return a, b, c


q = 100000 if mode == "max" else rng.randint(1, 6)
lines = [str(q)]
for _ in range(q):
    a, b, c = one()
    lines.append(f"{a[0]} {a[1]} {b[0]} {b[1]} {c[0]} {c[1]}")
print("\n".join(lines))
