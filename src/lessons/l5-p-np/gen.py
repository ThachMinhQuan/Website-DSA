# Sinh dữ liệu CHIAQUA. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 12, có bộ "bẫy tham lam" kiểu 3 3 2 2 2 (tham lam lệch 2, tối ưu 0) và bộ giá trị lớn.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 20
    a = [rng.randint(1, 10**9) for _ in range(n)]
else:
    kind = rng.randint(0, 3)
    if kind == 0:  # bẫy: hai món lớn bằng nhau + ba món nhỏ có tổng bằng hai món lớn
        k = rng.randint(2, 30)
        a = [3 * k, 3 * k, 2 * k, 2 * k, 2 * k]
        a += [rng.randint(1, 5) for _ in range(rng.randint(0, 3))]
    elif kind == 1:
        a = [rng.randint(1, 10) for _ in range(rng.randint(1, 12))]
    elif kind == 2:
        a = [rng.randint(1, 100) for _ in range(rng.randint(1, 12))]
    else:
        a = [rng.randint(1, 10**9) for _ in range(rng.randint(1, 12))]
    rng.shuffle(a)
    n = len(a)
print(n)
print(" ".join(map(str, a)))
