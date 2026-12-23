# Sinh dữ liệu PHATSONG. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: q ≤ 6, toạ độ trong [−5, 5] (hay rơi đúng đầu mút, đúng trên đường). A ≠ B.
# Bộ max: q = 10^5, toạ độ ±10^4 (cr² tới 6,4·10^17).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
M = 10 ** 4 if mode == "max" else 5
q = 100000 if mode == "max" else rng.randint(1, 6)
lines = [str(q)]
for _ in range(q):
    a = (rng.randint(-M, M), rng.randint(-M, M))
    while True:
        b = (rng.randint(-M, M), rng.randint(-M, M))
        if b != a:
            break
    if mode == "max" and rng.random() < 0.1:  # cực trị: đoạn chéo cả khung, P ở góc
        a, b = (-M, -M), (M, M - 1)
        p = (rng.choice([-M, M]), rng.choice([-M, M]))
    else:
        p = (rng.randint(-M, M), rng.randint(-M, M))
    lines.append(f"{p[0]} {p[1]} {a[0]} {a[1]} {b[0]} {b[1]}")
print("\n".join(lines))
