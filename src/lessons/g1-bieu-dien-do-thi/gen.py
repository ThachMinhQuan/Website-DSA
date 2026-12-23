# Sinh dữ liệu BANBE. Cách gọi: gen.py <seed> <small|max>
# Thêm chỉ khi cạnh chưa có (u ≠ v); xoá chỉ cạnh đang có.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, q = 100000, 200000
else:
    n, q = rng.randint(2, 6), rng.randint(1, 10)
have = []
pos = {}
lines = []
while len(lines) < q:
    if have and rng.random() < 0.3:
        i = rng.randrange(len(have))
        u, v = have[i]
        last = have.pop()
        if i < len(have):
            have[i] = last
            pos[last] = i
        del pos[(u, v)]
        lines.append(f"2 {v} {u}" if rng.random() < 0.5 else f"2 {u} {v}")
    else:
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u == v:
            continue
        a, b = min(u, v), max(u, v)
        if (a, b) in pos:
            continue
        pos[(a, b)] = len(have)
        have.append((a, b))
        lines.append(f"1 {u} {v}")
print(n, q)
print("\n".join(lines))
