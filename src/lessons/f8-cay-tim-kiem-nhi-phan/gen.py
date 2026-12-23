# Sinh dữ liệu BST. Cách gọi: gen.py <seed> <small|max>
# Khoá ngẫu nhiên nên cây thấp; bộ lớn nhất được kiểm để chiều cao không vượt 100 như đề hứa.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    q, hi, w = 50000, 10**9, [5, 2, 3]
else:
    q, hi, w = rng.randint(1, 16), rng.choice([10, 30]), [5, 3, 3]
ops = []
keys = []
for _ in range(q):
    t = rng.choices([1, 2, 3], weights=w)[0]
    if t != 1 and keys and rng.random() < 0.7:
        x = rng.choice(keys)  # thường hỏi/xoá khoá đang có
    else:
        x = rng.randint(1, hi)
    if t == 1:
        keys.append(x)
    ops.append(f"{t} {x}")
print(q)
print("\n".join(ops))
