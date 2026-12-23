# Sinh dữ liệu DOCNHANH. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ cố ý dùng khoảng trắng lộn xộn: nhiều dấu cách, tab, dòng trống, CRLF kiểu Windows, số 0, số âm, số ±10^9.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def value():
    r = rng.random()
    if r < 0.1:
        return rng.choice([0, 10**9, -(10**9), -1, 1])
    if r < 0.5:
        return rng.randint(-99, 99)
    return rng.randint(-(10**9), 10**9)


if mode == "max":
    n = 200000
    a = [rng.randint(-(10**9), 10**9) for _ in range(n)]
    sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
else:
    n = rng.randint(1, 12)
    a = [value() for _ in range(n)]
    seps = [" ", "  ", "\t", "\n", "\r\n", " \n\n "]
    out = str(n) + rng.choice(["\n", "\r\n", "   "])
    out += "".join(str(x) + (rng.choice(seps) if k + 1 < n else "") for k, x in enumerate(a))
    out += rng.choice(["", "\n", "\r\n", "  \n"])
    sys.stdout.buffer.write(out.encode())
