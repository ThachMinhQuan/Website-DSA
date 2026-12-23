# Sinh dữ liệu BOCSOI. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    k = 10
    S = rng.sample(range(1, 101), k)
    T = 1000
    games = [[rng.randint(0, 100000) for _ in range(200)] for _ in range(T)]
    games[0] = [100000] * 200
else:
    k = rng.choice([0, 0, 1, 2, 3, 3])
    S = rng.sample(range(1, 6), k)
    T = rng.randint(1, 5)
    hi = 7 if k == 0 else 10
    games = [[rng.randint(0, hi) for _ in range(rng.randint(1, 3))] for _ in range(T)]
lines = [" ".join(map(str, [k] + S)), str(T)]
lines += [" ".join(map(str, [len(h)] + h)) for h in games]
sys.stdout.write("\n".join(lines) + "\n")
