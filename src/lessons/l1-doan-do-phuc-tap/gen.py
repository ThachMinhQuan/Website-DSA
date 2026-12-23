# Sinh dữ liệu KIPGIO. Cách gọi: gen.py <seed> <small|max>
# Phần lớn n được chọn sát ngưỡng của một lớp (n^2 ≈ B, n! ≈ B, ...) để bắt lỗi lệch một.
import math
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def near_threshold(T):
    B = T * 10**8
    k = rng.randint(0, 8)
    if k == 0:
        base = rng.choice([11, 12, 13, 14])
    elif k == 1:
        base = B.bit_length() - 1
    elif k in (2, 3, 4):
        base = round(B ** (1 / (6 - k)))
    elif k == 5:
        base = round(B ** (2 / 3))
    elif k == 6:
        base = B // 25
    elif k == 7:
        base = B
    else:
        base = B * B
    return max(1, base + rng.randint(-3, 3))


def one():
    T = rng.randint(1, 10)
    r = rng.random()
    if r < 0.6:
        n = near_threshold(T)
    elif r < 0.8:
        n = rng.randint(1, 10 ** rng.randint(1, 18))
    else:
        n = rng.choice([1, 2, 3, 10**18, 10**18 - 1, rng.randint(1, 40)])
    return min(n, 10**18), T


if mode == "max":
    q = 100000
else:
    q = rng.randint(1, 6)
rows = [one() for _ in range(q)]
print(q)
print("\n".join(f"{n} {T}" for n, T in rows))
