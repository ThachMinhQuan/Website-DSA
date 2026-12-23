# Sinh dữ liệu PHATSONG. Cách gọi: gen.py <seed> <small|max>
# Đồ thị vô hướng, không khuyên, không cạnh lặp.
# Bộ nhỏ: n <= 7, mật độ ngẫu nhiên; đôi khi gài sẵn chu trình lẻ hoặc một khối đầy đủ.
# Bộ max: 7 đỉnh đầu lẻ loi, 6 đỉnh cuối nối đủ (sắc số 6): khi thử 5 màu, quay lui phải duyệt
#         mọi cách tô 7 đỉnh đầu rồi mới phát hiện khối cuối không tô được.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

if mode == "max":
    n, a = 13, 7
    edges = [(u, v) for u in range(a + 1, n + 1) for v in range(u + 1, n + 1)]
else:
    n = rng.randint(1, 7) if rng.random() < 0.1 else rng.randint(3, 7)
    p = rng.choice([0.0, 0.25, 0.4, 0.55, 0.7, 0.85])
    used = set()
    edges = []
    kind = rng.random()
    if kind < 0.25 and n >= 3:
        # chu trình lẻ hoặc chẵn trên vài đỉnh ngẫu nhiên
        k = rng.randint(3, n)
        cyc = rng.sample(range(1, n + 1), k)
        for i in range(k):
            a, b = cyc[i], cyc[(i + 1) % k]
            used.add((min(a, b), max(a, b)))
    elif kind < 0.4 and n >= 3:
        # một khối đầy đủ
        grp = rng.sample(range(1, n + 1), rng.randint(3, n))
        for i in range(len(grp)):
            for j in range(i + 1, len(grp)):
                used.add((min(grp[i], grp[j]), max(grp[i], grp[j])))
    for u in range(1, n + 1):
        for v in range(u + 1, n + 1):
            if rng.random() < p:
                used.add((u, v))
    edges = sorted(used)
    rng.shuffle(edges)
print(n, len(edges))
if edges:
    print("\n".join(f"{u} {v}" if rng.random() < 0.5 else f"{v} {u}" for u, v in edges))
