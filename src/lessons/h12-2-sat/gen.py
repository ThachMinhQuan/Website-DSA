# Sinh dữ liệu CHONCA. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 8, số yêu cầu quanh ngưỡng có/không nghiệm. Bộ max: n = 5·10^4, m = 10^5,
# mệnh đề sinh từ một nghiệm ẩn (luôn có nghiệm, đồ thị kéo theo lớn và rối).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def lit(n):
    i = rng.randint(1, n)
    return i if rng.random() < 0.5 else -i


if mode == "max":
    n, m = 50000, 100000
    hidden = [rng.randint(0, 1) for _ in range(n + 1)]
    cl = []
    for _ in range(m):
        a, b = lit(n), lit(n)
        ok_a = hidden[abs(a)] == (1 if a > 0 else 0)
        ok_b = hidden[abs(b)] == (1 if b > 0 else 0)
        if not ok_a and not ok_b:
            a = -a
        cl.append((a, b))
else:
    n = rng.randint(1, 8)
    m = rng.randint(n, 4 * n + 2) if rng.random() < 0.7 else rng.randint(0, n)
    cl = [(lit(n), lit(n)) for _ in range(m)]
print(n, m)
for a, b in cl:
    print(a, b)
