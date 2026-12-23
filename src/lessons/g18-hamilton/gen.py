# Sinh dữ liệu THAMQUAN. Cách gọi: gen.py <seed> <small|max>
# Đồ thị vô hướng, không khuyên, không cạnh lặp.
# Bộ max: n = 16, đồ thị đầy đủ K15 cộng một đỉnh cô lập (đánh số xáo trộn): KHÔNG có đường Hamilton,
# và từ mỗi đỉnh xuất phát quay lui phải đi qua mọi tập con của K15: trường hợp xấu nhất 2^n · n².
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
if mode == "max":
    n = 16
    perm = list(range(1, n + 1))
    rng.shuffle(perm)
    clique = perm[:15]
    edges = [(clique[i], clique[j]) for i in range(15) for j in range(i + 1, 15)]
else:
    n = rng.randint(1, 7)
    m = rng.randint(0, min(12, n * (n - 1) // 2))
    used = set()
    edges = []
    while len(edges) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u != v and (min(u, v), max(u, v)) not in used:
            used.add((min(u, v), max(u, v)))
            edges.append((u, v))
rng.shuffle(edges)
print(n, len(edges))
print("\n".join(f"{u} {v}" for u, v in edges))
