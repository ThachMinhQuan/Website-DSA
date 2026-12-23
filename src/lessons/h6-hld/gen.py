# Sinh dữ liệu TUANTRA. Cách gọi: gen.py <seed> <small|max>
# Cây ngẫu nhiên nhãn xáo, mức nguy hiểm |a| <= 10^9. Câu cuối luôn là câu hỏi loại 2.
# Bộ max: n = q = 5·10^4, cây "chổi" ngẫu nhiên có nhiều chuỗi nhẹ (đường đi cắt qua nhiều chuỗi).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

if mode == "max":
    n, q, V = 50000, 50000, 10 ** 9
else:
    n, q, V = rng.randint(1, 10), rng.randint(1, 8), rng.choice([9, 10 ** 9])
lab = list(range(1, n + 1))
rng.shuffle(lab)
edges = []
for i in range(2, n + 1):
    if mode == "max":
        p = i // 2 if rng.random() < 0.5 else rng.randint(max(1, i - 3), i - 1)
    else:
        p = rng.randint(1, i - 1)
    edges.append((lab[p - 1], lab[i - 1]))
rng.shuffle(edges)
print(n, q)
print(" ".join(str(rng.randint(-V, V)) for _ in range(n)))
for u, v in edges:
    print(u, v) if rng.random() < 0.5 else print(v, u)
qs = []
for k in range(q):
    if k < q - 1 and rng.random() < 0.4:
        qs.append(f"1 {rng.randint(1, n)} {rng.randint(-V, V)}")
    else:
        qs.append(f"2 {rng.randint(1, n)} {rng.randint(1, n)}")
print("\n".join(qs))
