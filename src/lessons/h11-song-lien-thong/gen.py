# Sinh dữ liệu CUMBEN. Cách gọi: gen.py <seed> <small|max>
# Đồ thị vô hướng không khuyên, không cạnh lặp, có thể không liên thông, có đỉnh lẻ loi.
# Bộ nhỏ: thường là vài vòng nhỏ nối nhau qua đỉnh chung hoặc cầu (nhiều khối). Bộ max: n = m = 10^5,
# chuỗi dài các vòng nhỏ nối đuôi (rất nhiều khối, DFS sâu).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

used = set()
edges = []


def add(u, v):
    if u != v and (min(u, v), max(u, v)) not in used:
        used.add((min(u, v), max(u, v)))
        edges.append((u, v))


if mode == "max":
    n = 100000
    lab = list(range(1, n + 1))
    rng.shuffle(lab)
    i = 0
    while i + 1 < n and len(edges) < 100000 - 3:
        k = rng.randint(2, 4)  # vòng k + 1 đỉnh từ lab[i] tới lab[i + k], nối lại lab[i]
        if i + k >= n:
            break
        for j in range(i, i + k):
            add(lab[j], lab[j + 1])
        if k >= 2:
            add(lab[i + k], lab[i])
        i += k
else:
    n = rng.randint(1, 8)
    for _ in range(rng.randint(0, 3)):  # vài vòng nhỏ
        k = rng.randint(3, min(5, max(3, n)))
        if k > n:
            break
        cyc = rng.sample(range(1, n + 1), k)
        for j in range(k):
            add(cyc[j], cyc[(j + 1) % k])
    for _ in range(rng.randint(0, n)):  # cạnh lẻ
        add(rng.randint(1, n), rng.randint(1, n))
rng.shuffle(edges)
print(n, len(edges))
for u, v in edges:
    print(u, v) if rng.random() < 0.5 else print(v, u)
