# Sinh dữ liệu VUONCAY. Cách gọi: gen.py <seed> <small|max>
# Đa giác hình sao (đơn): sắp các điểm theo góc quanh một tâm nằm trong; bỏ điểm trùng góc. Chiều ngẫu nhiên.
# Bộ nhỏ: n ≤ 9, toạ độ trong [−6, 6]. Bộ max: n = 10^5, toạ độ ±10^6.
import math
import random
import sys

seed, mode = int(sys.argv[1]), sys.argv[2]
rng = random.Random(seed)
M = 10 ** 6 if mode == "max" else 6
want = 100000 if mode == "max" else rng.randint(3, 9)


def build():
    if mode == "max":
        # góc tăng dần, bán kính ngẫu nhiên: luôn hình sao quanh gốc
        pts = []
        seen = set()
        for k in range(want * 2):
            a = 2 * math.pi * k / (want * 2)
            r = rng.uniform(0.3, 1.0) * M
            q = (round(r * math.cos(a)), round(r * math.sin(a)))
            g = math.gcd(abs(q[0]), abs(q[1]))
            key = (q[0] // g, q[1] // g) if g else (0, 0)
            if key not in seen and key != (0, 0):
                seen.add(key)
                pts.append(q)
            if len(pts) == want:
                break
        return pts
    while True:
        k = want
        cand = list({(rng.randint(-M, M), rng.randint(-M, M)) for _ in range(k)})
        if len(cand) < 3:
            continue
        cx = sum(a for a, _ in cand) / len(cand)
        cy = sum(b for _, b in cand) / len(cand)
        cand.sort(key=lambda q: (math.atan2(q[1] - cy, q[0] - cx), (q[0] - cx) ** 2 + (q[1] - cy) ** 2))
        pts = []
        for q in cand:  # bỏ điểm cùng góc với điểm trước (tránh cạnh đi ra rồi quay lại)
            if pts:
                a1 = math.atan2(pts[-1][1] - cy, pts[-1][0] - cx)
                a2 = math.atan2(q[1] - cy, q[0] - cx)
                if abs(a1 - a2) < 1e-9:
                    continue
            pts.append(q)
        if len(pts) < 3:
            continue
        s = sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1] for i in range(len(pts)))
        if s != 0:
            return pts


pts = build()
if rng.random() < 0.5:
    pts.reverse()
print(len(pts))
print("\n".join(f"{a} {b}" for a, b in pts))
