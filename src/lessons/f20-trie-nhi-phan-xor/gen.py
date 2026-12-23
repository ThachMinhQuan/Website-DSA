# Sinh dữ liệu MAKHOA. Cách gọi: gen.py <seed> <small|max>
# Thao tác cuối luôn là câu hỏi. Có thể hỏi khi kho rỗng (in -1).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    q, hi = 100000, (1 << 30) - 1
else:
    q, hi = rng.randint(1, 10), rng.choice([7, 15, 63])
print(q)
for k in range(q):
    t = rng.randint(1, 2) if k < q - 1 else 2
    print(t, rng.randint(0, hi))
