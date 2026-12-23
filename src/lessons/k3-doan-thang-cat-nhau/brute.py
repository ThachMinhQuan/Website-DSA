# Đối chiếu GIAOLO bằng tham số hoá với phân số chính xác: A + t·r và C + u·s, r = B − A, s = D − C.
import sys
from fractions import Fraction


def cross(a, b):
    return a[0] * b[1] - a[1] * b[0]


def dot(a, b):
    return a[0] * b[0] + a[1] * b[1]


def classify(A, B, C, D):
    r = (B[0] - A[0], B[1] - A[1])
    s = (D[0] - C[0], D[1] - C[1])
    ca = (C[0] - A[0], C[1] - A[1])
    den = cross(r, s)
    if den != 0:
        t = Fraction(cross(ca, s), den)
        u = Fraction(cross(ca, r), den)
        if 0 <= t <= 1 and 0 <= u <= 1:
            return "CAT" if 0 < t < 1 and 0 < u < 1 else "CHAM"
        return "KHONG"
    if cross(ca, r) != 0:  # song song, không trùng đường
        return "KHONG"
    rr = dot(r, r)
    t0 = Fraction(dot(ca, r), rr)
    t1 = Fraction(dot((D[0] - A[0], D[1] - A[1]), r), rr)
    lo, hi = max(0, min(t0, t1)), min(1, max(t0, t1))
    if lo < hi:
        return "CHONG"
    return "CHAM" if lo == hi else "KHONG"


data = list(map(int, sys.stdin.read().split()))
q = data[0]
out = []
for k in range(q):
    v = data[1 + 8 * k: 9 + 8 * k]
    out.append(classify((v[0], v[1]), (v[2], v[3]), (v[4], v[5]), (v[6], v[7])))
print("\n".join(out))
