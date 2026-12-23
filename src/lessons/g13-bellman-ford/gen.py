# Sinh dữ liệu DOIDIEM. Cách gọi: gen.py <seed> <small|max>
# Đồ thị có hướng, không khuyên, không cạnh lặp, |w| ≤ 10^6.
# Bộ max: một đường qua mọi đỉnh, cạnh ghi theo thứ tự ngược để mỗi vòng chỉ tiến một bước (cần đủ n - 1 vòng),
# cạnh còn lại trọng số dương lớn nên không có chu trình âm.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n, m = 1000, 5000
    perm = list(range(1, n + 1))
    rng.shuffle(perm)
    s = perm[0]
    path = [(perm[i], perm[i + 1], rng.randint(-1000, 1000)) for i in range(n - 1)]
    used = {(u, v) for u, v, _ in path}
    rest = []
    while len(used) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u != v and (u, v) not in used:
            used.add((u, v))
            rest.append((u, v, rng.randint(10**6 - 1000, 10**6)))
    edges = rest + path[::-1]
else:
    n = rng.randint(1, 6)
    m = rng.randint(0, min(10, n * (n - 1)))
    s = rng.randint(1, n)
    used = set()
    edges = []
    while len(edges) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u != v and (u, v) not in used:
            used.add((u, v))
            edges.append((u, v, rng.randint(-4, 9)))
print(n, len(edges), s)
print("\n".join(f"{u} {v} {w}" for u, v, w in edges))
