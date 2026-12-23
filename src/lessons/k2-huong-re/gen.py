# Sinh dữ liệu LOTRINH. Cách gọi: gen.py <seed> <small|max>
# Bộ nhỏ: n ≤ 10, toạ độ trong [−4, 4], hay có đoạn thẳng hàng (đi tiếp hoặc quay lại). Hai điểm liền nhau khác nhau.
# Bộ max: n = 2·10^5, toạ độ ±10^9.
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
M = 10 ** 9 if mode == "max" else 4
n = 200000 if mode == "max" else rng.randint(3, 10)
pts = [(rng.randint(-M, M), rng.randint(-M, M))]
while len(pts) < n:
    last = pts[-1]
    r = rng.random()
    cand = None
    if len(pts) >= 2 and r < 0.3:  # đi tiếp cùng phương (thẳng hoặc quay đầu)
        ux, uy = last[0] - pts[-2][0], last[1] - pts[-2][1]
        t = rng.choice([1, -1, 2, -2])
        cand = (last[0] + ux * t, last[1] + uy * t)
        if max(abs(cand[0]), abs(cand[1])) > M:
            cand = None
    if cand is None:
        cand = (rng.randint(-M, M), rng.randint(-M, M))
    if cand != last:
        pts.append(cand)
print(n)
print("\n".join(f"{a} {b}" for a, b in pts))
