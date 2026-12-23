# Sinh dữ liệu DOANSUM. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = q = 200000
    lim = 10**9
else:
    n = rng.randint(1, 10)
    q = rng.randint(1, 10)
    lim = 20
a = [rng.randint(-lim, lim) for _ in range(n)]
ops = []
for _ in range(q):
    if rng.random() < 0.4:
        ops.append(f"1 {rng.randint(1, n)} {rng.randint(-lim, lim)}")
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
        ops.append(f"2 {l} {r}")
sys.stdout.write(f"{n} {q}\n{' '.join(map(str, a))}\n" + "\n".join(ops) + "\n")
