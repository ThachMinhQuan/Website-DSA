# Sinh dữ liệu BIT. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
OPS = ["and", "or", "xor", "shl", "shr", "cnt", "low", "get", "set", "clr", "flip"]
LIM = 2 ** 60


def val(big):
    if big:
        return rng.randrange(LIM)
    kind = rng.randint(0, 5)
    if kind == 0:
        return 0
    if kind == 1:
        return 2 ** rng.randint(0, 59)
    if kind == 2:
        return 2 ** rng.randint(1, 60) - 1
    if kind == 3:
        return rng.randint(0, 300)
    return rng.randrange(LIM)


def line(big):
    op = rng.choice(OPS)
    a = val(big)
    if op in ("cnt", "low"):
        return f"{op} {a}"
    if op in ("and", "or", "xor"):
        return f"{op} {a} {val(big)}"
    if op == "shl":
        k = rng.randint(0, 62)
        a %= 2 ** (62 - k)
        return f"shl {a} {k}"
    return f"{op} {a} {rng.randint(0, 59)}"


q = 200000 if mode == "max" else rng.randint(1, 12)
lines = [line(mode == "max") for _ in range(q)]
sys.stdout.write(f"{q}\n" + "\n".join(lines) + "\n")
