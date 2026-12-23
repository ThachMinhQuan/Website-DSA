# Sinh dữ liệu SOLON. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def num(length):
    if length == 1:
        return str(rng.randint(0, 9))
    kind = rng.randint(0, 4)
    if kind == 0:
        return "9" * length                       # chuỗi nhớ dài
    if kind == 1:
        return "1" + "0" * (length - 1)           # chuỗi mượn dài
    return str(rng.randint(1, 9)) + "".join(rng.choice("0123456789") for _ in range(length - 1))


lines = []
if mode == "max":
    lines.append(f"{num(200000)} + {num(200000)}")
    lines.append(f"{'1' + '0' * 199999} - {'9' * 199999}")
    lines.append(f"{num(190000)} / 999999937")
    lines.append(f"{num(1000)} * {num(1000)}")
else:
    q = rng.randint(1, 6)
    for _ in range(q):
        op = rng.choice("+-*/")
        if op == "/":
            b = rng.choice([1, 7, 10, rng.randint(1, 10**9), 10**9])
            lines.append(f"{num(rng.randint(1, 40))} / {b}")
        elif op == "*":
            lines.append(f"{num(rng.randint(1, 25))} * {num(rng.randint(1, 25))}")
        else:
            a, b = num(rng.randint(1, 40)), num(rng.randint(1, 40))
            if rng.random() < 0.2:
                b = a
            lines.append(f"{a} {op} {b}")
sys.stdout.write(f"{len(lines)}\n" + "\n".join(lines) + "\n")
