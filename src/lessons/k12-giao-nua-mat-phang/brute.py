# Đối chiếu ANTOAN: cắt dần hình vuông bằng từng nửa mặt phẳng (Sutherland–Hodgman) với phân số chính xác,
# bỏ đỉnh trùng và đỉnh thẳng hàng, rồi gán mỗi cạnh cho đường có chỉ số nhỏ nhất chứa nó (cùng hướng). O(n²).
import sys
from fractions import Fraction

data = list(map(int, sys.stdin.read().split()))
n, L = data[0], data[1]
lines = []
for i in range(n):
    x1, y1, x2, y2 = data[2 + 4 * i: 6 + 4 * i]
    lines.append((x1, y1, x2 - x1, y2 - y1, i + 1))
lines += [(L, -L, 0, 2 * L, n + 1), (L, L, -2 * L, 0, n + 2), (-L, L, 0, -2 * L, n + 3), (-L, -L, 2 * L, 0, n + 4)]


def side(h, p):
    return h[2] * (p[1] - h[1]) - h[3] * (p[0] - h[0])


poly = [(Fraction(L), Fraction(-L)), (Fraction(L), Fraction(L)), (Fraction(-L), Fraction(L)), (Fraction(-L), Fraction(-L))]
for h in lines[:n]:
    out = []
    for k in range(len(poly)):
        p, q = poly[k], poly[(k + 1) % len(poly)]
        sp, sq = side(h, p), side(h, q)
        if sp >= 0:
            out.append(p)
        if (sp > 0 and sq < 0) or (sp < 0 and sq > 0):
            t = sp / (sp - sq)
            out.append((p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t))
    poly = out
    if not poly:
        break


def simplify(pts):
    changed = True
    while changed and len(pts) >= 3:
        changed = False
        m = len(pts)
        for k in range(m):
            a, b, c = pts[k - 1], pts[k], pts[(k + 1) % m]
            if b == a or (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) == 0:
                pts = pts[:k] + pts[k + 1:]
                changed = True
                break
    return pts


poly = simplify(poly)
area2 = sum(poly[k][0] * poly[(k + 1) % len(poly)][1] - poly[(k + 1) % len(poly)][0] * poly[k][1] for k in range(len(poly))) if len(poly) >= 3 else 0
if len(poly) < 3 or area2 == 0:
    print(0)
else:
    ids = []
    for k in range(len(poly)):
        p, q = poly[k], poly[(k + 1) % len(poly)]
        best = None
        for h in lines:
            if side(h, p) == 0 and side(h, q) == 0 and h[2] * (q[0] - p[0]) + h[3] * (q[1] - p[1]) > 0:
                best = h[4] if best is None else min(best, h[4])
        ids.append(best)
    k = ids.index(min(ids))
    ids = ids[k:] + ids[:k]
    print(len(ids))
    print(" ".join(map(str, ids)))
