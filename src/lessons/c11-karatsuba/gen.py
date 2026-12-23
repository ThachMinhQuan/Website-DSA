# Sinh dữ liệu NHANLON. Cách gọi: gen.py <seed> <small|max> [số chữ số tối đa]
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def num(length):
    if length == 1:
        return str(rng.randint(0, 9))
    kind = rng.random()
    if kind < 0.1:
        return "9" * length  # nhiều nhớ nhất
    if kind < 0.2:
        return "1" + "0" * (length - 1)
    return str(rng.randint(1, 9)) + "".join(str(rng.randint(0, 9)) for _ in range(length - 1))


if mode == "max":
    lim = int(sys.argv[3]) if len(sys.argv) > 3 else 10000
    print(num(lim))
    print(num(lim))
else:
    lim = rng.choice([3, 20, 40, 150])
    print(num(rng.randint(1, lim)))
    print(num(rng.randint(1, lim)))
