# Sinh dữ liệu PHATBAO. Cách gọi: gen.py <seed> <small|max>
# Đồ thị vô hướng, không khuyên, không cạnh lặp, m ≥ 1.
# Bộ nhỏ: phần lớn dựng từ một hoặc vài đường đi ngẫu nhiên (hay có đường Euler), còn lại ngẫu nhiên.
# Bộ max: một chu trình đi qua mọi đỉnh nhiều vòng (bậc chẵn, liên thông) nên phải in đủ m + 1 đỉnh.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)


def walk_edges(n, steps, start, used):
    out = []
    u = start
    for _ in range(steps * 4):
        if len(out) == steps:
            break
        v = rng.randint(1, n)
        key = (min(u, v), max(u, v))
        if v != u and key not in used:
            used.add(key)
            out.append((u, v))
            u = v
    return out


if mode == "max":
    n, m = 50000, 100000
    used = set()
    edges = []
    # nối các vòng ngẫu nhiên khép kín: mỗi vòng giữ bậc chẵn
    while len(edges) < m - 10:
        k = min(rng.randint(3, 2000), m - len(edges))
        cyc = [1] + rng.sample(range(2, n + 1), k - 1)
        ok = all((min(cyc[i], cyc[(i + 1) % k]), max(cyc[i], cyc[(i + 1) % k])) not in used for i in range(k))
        if not ok:
            continue
        for i in range(k):
            a, b = cyc[i], cyc[(i + 1) % k]
            used.add((min(a, b), max(a, b)))
            edges.append((a, b))
else:
    n = rng.randint(2, 7)
    used = set()
    kind = rng.random()
    if kind < 0.45:
        edges = walk_edges(n, rng.randint(1, 8), rng.randint(1, n), used)
    elif kind < 0.65 and n >= 4:
        # một đường đi rồi thêm cạnh lẻ loi: thường thành 4 đỉnh bậc lẻ
        edges = walk_edges(n, rng.randint(2, 6), rng.randint(1, n), used)
        edges += walk_edges(n, 1, rng.randint(1, n), used)
    elif kind < 0.85 and n >= 4:
        # hai nhóm đỉnh rời nhau, mỗi nhóm một đường: cạnh không liên thông
        half = n // 2
        edges = []
        for lo, hi in ((1, half), (half + 1, n)):
            u = rng.randint(lo, hi)
            for _ in range(3):
                v = rng.randint(lo, hi)
                if v != u and (min(u, v), max(u, v)) not in used:
                    used.add((min(u, v), max(u, v)))
                    edges.append((u, v))
                    u = v
    else:
        edges = []
        for _ in range(rng.randint(1, min(8, n * (n - 1) // 2))):
            u, v = rng.randint(1, n), rng.randint(1, n)
            if u != v and (min(u, v), max(u, v)) not in used:
                used.add((min(u, v), max(u, v)))
                edges.append((u, v))
    if not edges:
        edges = [(1, 2)]
rng.shuffle(edges)
print(n, len(edges))
print("\n".join(f"{u} {v}" if rng.random() < 0.5 else f"{v} {u}" for u, v in edges))
