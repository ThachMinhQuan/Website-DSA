# Sinh dữ liệu TUOICAY. Cách gọi: gen.py <seed> <small|max>
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = m = 10000
    vhi = 10**9
else:
    n = rng.randint(1, 8)
    m = rng.randint(1, 10)
    vhi = rng.choice([3, 10**9])
days = []
for _ in range(m):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    days.append((l, r, rng.randint(1, vhi)))
# nhu cầu: phần lớn đạt được giữa chừng, một số không bao giờ đạt
total = sum(v for _, _, v in days)
need = [rng.randint(1, max(1, total // 2 + 1)) if rng.random() < 0.85 else total * 3 + 1 for _ in range(n)]
lines = [f"{n} {m}", " ".join(map(str, need))] + [f"{l} {r} {v}" for l, r, v in days]
sys.stdout.write("\n".join(lines) + "\n")
