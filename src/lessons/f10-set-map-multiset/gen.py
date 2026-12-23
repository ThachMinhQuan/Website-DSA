# Sinh dữ liệu KHOHANG. Cách gọi: gen.py <seed> <small|max>
# Bộ lớn nhất: nửa đầu nhập nhiều khối lượng khác nhau (danh sách khoá dài), nửa sau trộn đủ bốn thao tác.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    q, hi = 50000, 10**9
else:
    q, hi = rng.randint(1, 16), rng.choice([8, 20])
ops = []
keys = []
for k in range(q):
    if mode == "max" and k < q // 2:
        t = 1
    else:
        t = rng.choices([1, 2, 3, 4], weights=[4, 3, 3, 2])[0]
    if t != 1 and keys and rng.random() < 0.6:
        x = rng.choice(keys)
    else:
        x = rng.randint(1, hi)
    if t == 1:
        keys.append(x)
    ops.append(f"{t} {x}")
print(q)
print("\n".join(ops))
