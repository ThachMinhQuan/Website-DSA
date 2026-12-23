# Sinh dữ liệu HONUOC. Cách gọi: gen.py <seed> <small|max>
# Đa giác hình sao (đơn), chiều ngẫu nhiên. Điểm hỏi: ngẫu nhiên, trùng đỉnh, nằm trên cạnh, cùng hàng ngang với đỉnh.
# Bộ nhỏ: n ≤ 9, toạ độ [−6, 6], q ≤ 8. Bộ max: n = 1000, q = 1000, toạ độ ±10^6.
import math
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
M = 10 ** 6 if mode == "max" else 6


def star(want):
    while True:
        cand = list({(rng.randint(-M, M), rng.randint(-M, M)) for _ in range(want)})
        if len(cand) < 3:
            continue
        cx = sum(a for a, _ in cand) / len(cand)
        cy = sum(b for _, b in cand) / len(cand)
        cand.sort(key=lambda t: (math.atan2(t[1] - cy, t[0] - cx), (t[0] - cx) ** 2 + (t[1] - cy) ** 2))
        pts = []
        for t in cand:
            if pts and abs(math.atan2(pts[-1][1] - cy, pts[-1][0] - cx) - math.atan2(t[1] - cy, t[0] - cx)) < 1e-12:
                continue
            pts.append(t)
        if len(pts) >= 3 and sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1] for i in range(len(pts))) != 0:
            return pts


pts = star(1000 if mode == "max" else rng.randint(3, 9))
if rng.random() < 0.5:
    pts.reverse()
n = len(pts)
q = 1000 if mode == "max" else rng.randint(1, 8)
qs = []
for _ in range(q):
    r = rng.random()
    if r < 0.15:
        qs.append(rng.choice(pts))
    elif r < 0.3:  # trung điểm nguyên của một cạnh (nếu có)
        i = rng.randrange(n)
        (x1, y1), (x2, y2) = pts[i], pts[(i + 1) % n]
        g = math.gcd(abs(x2 - x1), abs(y2 - y1))
        k = rng.randint(0, g)
        qs.append((x1 + (x2 - x1) // g * k, y1 + (y2 - y1) // g * k))
    elif r < 0.45:  # cùng hàng ngang với một đỉnh
        v = rng.choice(pts)
        qs.append((rng.randint(-M, M), v[1]))
    else:
        qs.append((rng.randint(-M - 1, M + 1), rng.randint(-M - 1, M + 1)))
print(n, q)
print("\n".join(f"{a} {b}" for a, b in pts))
print("\n".join(f"{a} {b}" for a, b in qs))
