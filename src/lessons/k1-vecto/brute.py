# Đối chiếu QUANSAT bằng cách khác: định lý cosin cho u·v, công thức diện tích tam giác (shoelace) cho u×v.
import sys

data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    xa, ya, xb, yb, xc, yc = map(int, data[1 + 6 * k: 7 + 6 * k])
    ab2 = (xb - xa) ** 2 + (yb - ya) ** 2
    ac2 = (xc - xa) ** 2 + (yc - ya) ** 2
    bc2 = (xc - xb) ** 2 + (yc - yb) ** 2
    dot2 = ab2 + ac2 - bc2  # = 2·u·v
    dot = dot2 // 2
    cross = xa * (yb - yc) + xb * (yc - ya) + xc * (ya - yb)  # = 2·diện tích có dấu ABC
    if bc2 < ab2 + ac2:
        loai = "NHON"
    elif bc2 == ab2 + ac2:
        loai = "VUONG"
    else:
        loai = "TU"
    out.append(f"{dot} {cross} {loai}")
print("\n".join(out))
