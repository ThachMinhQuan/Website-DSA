# Sinh dữ liệu AVL. Cách gọi: gen.py <seed> <small|max>
# Trộn các đoạn khoá tăng dần, giảm dần (làm BST thường suy biến) với khoá ngẫu nhiên và câu hỏi.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    q, hi = 50000, 10**9
else:
    q, hi = rng.randint(1, 18), rng.choice([12, 40])
ops = []
keys = []
while len(ops) < q:
    kind = rng.randint(0, 3)
    run = rng.randint(1, max(1, q // 4))
    start = rng.randint(1, hi)
    step = rng.choice([1, 2, 3]) if mode == "small" else rng.randint(1, 50)
    for j in range(run):
        if len(ops) >= q:
            break
        if kind == 0:
            x = start + j * step  # tăng dần
        elif kind == 1:
            x = start - j * step  # giảm dần
        elif kind == 2:
            x = rng.randint(1, hi)
        else:
            x = rng.choice(keys) if keys and rng.random() < 0.7 else rng.randint(1, hi)
            ops.append(f"2 {x}")
            continue
        x = min(max(x, 1), hi)
        keys.append(x)
        ops.append(f"1 {x}")
print(q)
print("\n".join(ops))
