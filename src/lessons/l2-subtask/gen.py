# Sinh dữ liệu GHEPDOI. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ phủ cả ba nhánh: n ≤ 12 (cách 1), n trong 2001..3000 với giá trị nhỏ không âm (cách 2) hoặc có số âm, số lớn (cách 3).
# Giá trị lấy từ một tập nhỏ để có nhiều cặp và nhiều giá trị lặp.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def make(n, lo, hi, pool_size):
    pool = [rng.randint(lo, hi) for _ in range(pool_size)]
    a = [rng.choice(pool) for _ in range(n)]
    i, j = rng.randrange(n), rng.randrange(n)
    S = a[i] + a[j] if rng.random() < 0.85 else rng.randint(2 * lo, 2 * hi)
    if abs(S) > 10**9:  # đề cho |S| ≤ 10^9
        S = rng.randint(max(2 * lo, -10**9), min(2 * hi, 10**9))
    return a, S


if mode == "max":
    # mỗi giá trị v trong tập đều có cặp S − v: đáp án cỡ 10^7, nhiều nhóm giá trị bằng nhau
    S = 123456789
    base = [rng.randint(S - 10**9, 10**9) for _ in range(1000)]
    pool = base + [S - v for v in base]
    a = [rng.choice(pool) for _ in range(200000)]
else:
    kind = rng.randint(0, 2)
    if kind == 0:
        a, S = make(rng.randint(1, 12), -6, 9, rng.randint(1, 6))
    elif kind == 1:
        a, S = make(rng.randint(2001, 3000), 0, 10**6, rng.randint(1, 50))
    else:
        a, S = make(rng.randint(2001, 3000), -10**9, 10**9, rng.randint(1, 50))
print(len(a), S)
print(" ".join(map(str, a)))
