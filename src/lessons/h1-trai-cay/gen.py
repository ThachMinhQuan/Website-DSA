# Sinh dữ liệu THIDUA. Cách gọi: gen.py <seed> <small|max>
# Cây ngẫu nhiên (cha của đỉnh i chọn ngẫu nhiên trước nó, rồi xáo nhãn), điểm |a| <= 10^9.
# Bộ max: n = q = 10^5, cây dạng đường dài pha nhánh (DFS sâu), câu hỏi trộn hai loại.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

if mode == "max":
    n, q, V = 100000, 100000, 10 ** 9
else:
    n, q, V = rng.randint(1, 9), rng.randint(1, 8), rng.choice([5, 100, 10 ** 9])

lab = list(range(1, n + 1))
rng.shuffle(lab)
edges = []
for i in range(2, n + 1):
    if mode == "max":
        p = i - 1 if rng.random() < 0.7 else rng.randint(1, i - 1)
    else:
        p = rng.randint(1, i - 1)
    edges.append((lab[p - 1], lab[i - 1]))
rng.shuffle(edges)
print(n, q)
print(" ".join(str(rng.randint(-V, V)) for _ in range(n)))
for u, v in edges:
    print(u, v) if rng.random() < 0.5 else print(v, u)
qs = []
for _ in range(q):
    v = rng.randint(1, n)
    if rng.random() < 0.5 and len(qs) < q - 1:  # câu cuối luôn là loại 2
        qs.append(f"1 {v} {rng.randint(-V, V)}")
    else:
        qs.append(f"2 {v}")
print("\n".join(qs))
