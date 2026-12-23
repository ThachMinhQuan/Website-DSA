# Sinh dữ liệu XEPHANG. Cách gọi: gen.py <seed> <small|max>
# Thao tác luôn hợp lệ: x, y đang trong hàng, x khác y.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, q, p_del = 200000, 200000, 0.3
else:
    n, q, p_del = rng.randint(1, 10), rng.randint(1, 12), rng.choice([0.1, 0.3, 0.6])
alive = list(range(1, n + 1))
where = {v: v - 1 for v in alive}  # vị trí trong alive để xoá O(1)
ops = []
for _ in range(q):
    if not alive:
        break
    if len(alive) >= 2 and rng.random() >= p_del:
        x, y = rng.sample(alive, 2)
        ops.append(f"1 {x} {y}")
    else:
        v = rng.choice(alive)
        i = where.pop(v)
        last = alive.pop()
        if last != v:
            alive[i] = last
            where[last] = i
        ops.append(f"2 {v}")
print(n, len(ops))
print("\n".join(ops))
