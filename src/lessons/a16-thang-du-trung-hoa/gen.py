# Sinh dữ liệu CRT. Cách gọi: gen.py <seed> <small|max>
import random
import sys
from math import gcd

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
tests = []
if mode == "max":
    for _ in range(10000):
        m1, m2 = rng.randint(5 * 10**8, 10**9), rng.randint(5 * 10**8, 10**9)
        L = m1 // gcd(m1, m2) * m2
        mods = [m1, m2] + [gcd(L, rng.randint(1, 10**9)) for _ in range(8)]
        rng.shuffle(mods)
        x = rng.randrange(L)
        eqs = [(x % m, m) for m in mods]
        if rng.random() < 0.3:  # làm hỏng một phương trình: thường thành vô nghiệm
            i = rng.randrange(10)
            r, m = eqs[i]
            eqs[i] = ((r + 1) % m, m)
        tests.append(eqs)
else:
    for _ in range(rng.randint(1, 3)):
        k = rng.randint(1, 4)
        mods = [rng.choice([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, rng.randint(1, 40)]) for _ in range(k)]
        if rng.random() < 0.5:
            x = rng.randint(0, 10**5)
            eqs = [(x % m, m) for m in mods]
        else:
            eqs = [(rng.randrange(m), m) for m in mods]
        tests.append(eqs)
lines = [str(len(tests))]
for eqs in tests:
    lines.append(str(len(eqs)))
    lines += [f"{r} {m}" for r, m in eqs]
sys.stdout.write("\n".join(lines) + "\n")
