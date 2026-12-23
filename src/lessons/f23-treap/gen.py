# Sinh dữ liệu XEPHANG. Cách gọi: gen.py <seed> <small|max>
# Thao tác cuối luôn là câu hỏi loại 3.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    q, hi = 50000, 10**9
else:
    q, hi = rng.randint(1, 12), rng.choice([5, 9, 30])
print(q)
cnt = 0
for j in range(q):
    r = rng.random()
    if j == q - 1 or r < 0.25:
        print(3, rng.randint(1, max(1, cnt + 1)))
    elif r < 0.75 or cnt == 0:
        print(1, rng.randint(0, hi))
        cnt += 1
    else:
        print(2, rng.randint(0, hi))
