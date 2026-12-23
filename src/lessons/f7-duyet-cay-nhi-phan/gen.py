# Sinh dữ liệu DUYETCAY. Cách gọi: gen.py <seed> <small|max>
# Gắn lần lượt các nút 2..n vào một chỗ con còn trống ngẫu nhiên; nhãn được xáo để gốc vẫn là 1.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
n = 10000 if mode == "max" else rng.randint(1, 15)
L = [0] * (n + 1)
R = [0] * (n + 1)
free = [(1, 0), (1, 1)]  # (nút, 0 = trái / 1 = phải)
chain = mode == "max"
for v in range(2, n + 1):
    if chain and v <= n // 2:
        # nửa đầu là một nhánh dài để thử độ sâu đệ quy
        u, side = v - 1, rng.randrange(2)
        free = [f for f in free if f[0] != u or f[1] != side]
    else:
        k = rng.randrange(len(free))
        u, side = free[k]
        free[k] = free[-1]
        free.pop()
    if side == 0:
        L[u] = v
    else:
        R[u] = v
    free += [(v, 0), (v, 1)]
# xáo nhãn 2..n
perm = list(range(2, n + 1))
rng.shuffle(perm)
lab = [0, 1] + perm
newL = [0] * (n + 1)
newR = [0] * (n + 1)
for u in range(1, n + 1):
    newL[lab[u]] = lab[L[u]] if L[u] else 0
    newR[lab[u]] = lab[R[u]] if R[u] else 0
print(n)
print("\n".join(f"{newL[u]} {newR[u]}" for u in range(1, n + 1)))
