# Đối chiếu PHATSONG: dựng hẳn chân hình chiếu H = A + t·AB bằng phân số, tính |PH|²; với đoạn thì kẹp t vào [0, 1].
import sys
from fractions import Fraction

data = list(map(int, sys.stdin.read().split()))
q = data[0]
out = []
for k in range(q):
    px, py, ax, ay, bx, by = data[1 + 6 * k: 7 + 6 * k]
    ux, uy = bx - ax, by - ay
    t = Fraction((px - ax) * ux + (py - ay) * uy, ux * ux + uy * uy)

    def d2(tt):
        hx, hy = ax + tt * ux, ay + tt * uy
        return (px - hx) ** 2 + (py - hy) ** 2

    line = d2(t)
    seg = d2(min(1, max(0, t)))
    out.append(f"{'TRONG' if 0 <= t <= 1 else 'NGOAI'} {line} {seg}")
print("\n".join(out))
