# Sinh dữ liệu DONRAC. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: R, C ≤ 6, ô rác ngẫu nhiên không lặp. Bộ max: R = C = 5·10^4, m = 10^5 ô rác:
# nửa là "bậc thang" (hàng i có rác ở cột i và i + 1, đường tăng dài), nửa ngẫu nhiên.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
cells = set()
if mode == "max":
    R = C = 50000
    for i in range(1, R + 1):
        cells.add((i, i))
        if i < C:
            cells.add((i, i + 1))
    while len(cells) < 100000:
        cells.add((rng.randint(1, R), rng.randint(1, C)))
else:
    R, C = rng.randint(1, 6), rng.randint(1, 6)
    for _ in range(rng.randint(0, R * C)):
        cells.add((rng.randint(1, R), rng.randint(1, C)))
lst = list(cells)
rng.shuffle(lst)
print(R, C, len(lst))
for r, c in lst:
    print(r, c)
