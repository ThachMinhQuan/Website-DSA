# Sinh dữ liệu BANGBAM. Cách gọi: gen.py <seed> <small|max>
# Bản nhỏ cố tình dùng các khóa cách nhau đúng M = 200003 để có va chạm.
import random
import sys

M = 200003
seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    q = 200000
    pool = [rng.randint(0, 10**9) for _ in range(100000)]
else:
    q = rng.randint(1, 15)
    base = rng.randint(0, M - 1)
    pool = [base + M * rng.randint(0, 4000) for _ in range(4)] + [rng.randint(0, 10**9) for _ in range(3)]
lines = [str(q)]
for _ in range(q):
    lines.append(f"{rng.randint(1, 3)} {rng.choice(pool)}")
sys.stdout.write("\n".join(lines) + "\n")
