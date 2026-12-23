# Sinh dữ liệu UCLN. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
pairs = []
if mode == "max":
    # cặp Fibonacci liên tiếp là trường hợp xấu nhất của Euclid
    fib = [1, 1]
    while fib[-1] <= 10**9:
        fib.append(fib[-1] + fib[-2])
    for _ in range(200000):
        if rng.random() < 0.5:
            pairs.append((fib[-2], fib[-3]))
        else:
            pairs.append((rng.randint(1, 10**9), rng.randint(1, 10**9)))
else:
    for _ in range(rng.randint(1, 8)):
        g = rng.randint(1, 30)
        a, b = g * rng.randint(1, 3000), g * rng.randint(1, 3000)
        kind = rng.randint(0, 4)
        if kind == 0:
            b = a
        elif kind == 1:
            a, b = 1, rng.randint(1, 10**5)
        elif kind == 2:
            # a lớn, b nhỏ để vét cạn vẫn chạy nhanh
            a, b = rng.randint(1, 10**9), rng.randint(1, 5000)
        pairs.append((a, b))
lines = [str(len(pairs))] + [f"{a} {b}" for a, b in pairs]
sys.stdout.write("\n".join(lines) + "\n")
