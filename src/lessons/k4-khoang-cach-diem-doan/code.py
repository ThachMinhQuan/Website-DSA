# K4. Cột phát sóng: trạm P và đoạn đường dây AB. In: hình chiếu của P lên đường AB nằm TRONG hay NGOAI đoạn,
# bình phương khoảng cách từ P tới đường thẳng AB và tới đoạn AB, dạng phân số tối giản p/q (q = 1 thì chỉ in p).
# t = AP·AB / |AB|² là vị trí hình chiếu trên AB (0 ở A, 1 ở B). Khoảng cách tới đường = |AB × AP| / |AB|.
import os
import sys
from math import gcd


def frac(p, q):
    g = gcd(p, q)
    p //= g
    q //= g
    return str(p) if q == 1 else f"{p}/{q}"


def main():
    # @file-io-begin
    if os.path.exists("PHATSONG.INP"):
        sys.stdin = open("PHATSONG.INP", "r")
        sys.stdout = open("PHATSONG.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    q = data[0]
    out = []
    for k in range(q):
        px, py, ax, ay, bx, by = data[1 + 6 * k: 7 + 6 * k]
        ux, uy, wx, wy = bx - ax, by - ay, px - ax, py - ay  # @vec
        L = ux * ux + uy * uy
        t = wx * ux + wy * uy  # @chieu
        cr = ux * wy - uy * wx  # @duong
        line = frac(cr * cr, L)
        if t < 0:  # @doan
            vi_tri, seg = "NGOAI", str(wx * wx + wy * wy)
        elif t > L:
            vx, vy = px - bx, py - by
            vi_tri, seg = "NGOAI", str(vx * vx + vy * vy)
        else:
            vi_tri, seg = "TRONG", line
        out.append(f"{vi_tri} {line} {seg}")  # @in
    print("\n".join(out))


main()
