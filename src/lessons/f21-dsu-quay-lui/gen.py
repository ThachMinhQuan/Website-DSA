# Sinh dữ liệu CAUPHAO. Cách gọi: gen.py <seed> <small|max>
# Thao tác 3 chỉ xuất hiện khi còn lần nối chưa huỷ; thao tác cuối luôn là câu hỏi.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, q = 200000, 200000
else:
    n, q = rng.randint(2, 6), rng.randint(1, 12)
lines = []
open_unions = 0
for k in range(q):
    r = rng.random()
    if k == q - 1:
        t = 2
    elif r < 0.5:
        t = 1
    elif r < 0.7 and open_unions:
        t = 3
    else:
        t = 2
    if t == 3:
        open_unions -= 1
        lines.append("3")
    else:
        if t == 1:
            open_unions += 1
        lines.append(f"{t} {rng.randint(1, n)} {rng.randint(1, n)}")
print(n, q)
print("\n".join(lines))
