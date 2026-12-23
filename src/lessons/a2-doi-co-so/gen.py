# Sinh dữ liệu DOICOSO. Cách gọi: gen.py <seed> <small|max>
import random
import sys

DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def write(x, b):
    if x == 0:
        return "0"
    s = ""
    while x:
        s = DIGITS[x % b] + s
        x //= b
    return s


q = 100000 if mode == "max" else rng.randint(1, 8)
lines = [str(q)]
for _ in range(q):
    b1, b2 = rng.randint(2, 36), rng.randint(2, 36)
    if mode == "max":
        x = rng.randint(10**17, 10**18)
        b1, b2 = rng.choice([2, 3, 10, 36]), rng.choice([2, 3])
    else:
        x = rng.choice([0, 1, rng.randint(0, 100), rng.randint(0, 10**6), rng.randint(0, 10**18), 10**18])
    lines.append(f"{write(x, b1)} {b1} {b2}")
sys.stdout.write("\n".join(lines) + "\n")
