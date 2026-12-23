# Sinh dữ liệu CATALAN. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
lines = []
if mode == "max":
    lines.append("cat 1000000")
    lines.append("keo 1000000 1000000")
    for _ in range(200000 - 2):
        if rng.random() < 0.5:
            lines.append(f"cat {rng.randint(0, 10**6)}")
        else:
            lines.append(f"keo {rng.randint(0, 10**6)} {rng.randint(1, 10**6)}")
else:
    for _ in range(rng.randint(1, 8)):
        if rng.random() < 0.5:
            lines.append(f"cat {rng.choice([0, 1, 2, rng.randint(0, 7), rng.randint(0, 2000)])}")
        else:
            n = rng.choice([0, 1, rng.randint(0, 12), rng.randint(0, 3000)])
            k = rng.choice([1, 2, rng.randint(1, 6), rng.randint(1, 3000)])
            lines.append(f"keo {n} {k}")
sys.stdout.write(f"{len(lines)}\n" + "\n".join(lines) + "\n")
