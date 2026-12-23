# Sinh dữ liệu CHIACAN. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = q = 100000
    hi = 10**9
else:
    n = rng.randint(1, 20)
    q = rng.randint(1, 10)
    hi = rng.choice([5, 10**9])
a = [rng.randint(-hi, hi) for _ in range(n)]
lines = [f"{n} {q}", " ".join(map(str, a))]
for _ in range(q):
    if rng.random() < 0.4:
        lines.append(f"1 {rng.randint(1, n)} {rng.randint(-hi, hi)}")
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
        if mode == "max":
            l, r = rng.randint(1, 10), rng.randint(n - 10, n)
        lines.append(f"2 {l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
