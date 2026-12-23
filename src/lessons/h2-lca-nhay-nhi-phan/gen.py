# Sinh dữ liệu HOHANG. Cách gọi: gen.py <seed> <small|max>
# Dòng 2 là cha p2..pn của người 2..n (cây gốc 1); nhãn được xáo nên cha không nhất thiết nhỏ hơn con.
# Bộ max: n = q = 10^5, cây gần như một đường dài (độ sâu lớn, mọi bước nhảy đều phải thử).
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)

if mode == "max":
    n, q = 100000, 100000
else:
    n, q = rng.randint(1, 12), rng.randint(1, 8)

# dựng cây trên thứ tự 0..n-1 (0 là gốc), rồi gán nhãn: gốc luôn là 1
lab = [1] + rng.sample(range(2, n + 1), n - 1)
par = [0] * (n + 1)
for i in range(1, n):
    if mode == "max":
        p = i - 1 if rng.random() < 0.9 else rng.randint(0, i - 1)
    else:
        p = rng.randint(max(0, i - 3), i - 1) if rng.random() < 0.5 else rng.randint(0, i - 1)
    par[lab[i]] = lab[p]
print(n, q)
print(" ".join(str(par[v]) for v in range(2, n + 1)))
print("\n".join(f"{rng.randint(1, n)} {rng.randint(1, n)}" for _ in range(q)))
