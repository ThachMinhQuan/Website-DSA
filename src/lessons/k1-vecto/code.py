# K1. Trạm quan sát: với mỗi bộ ba điểm A, B, C, đặt u = AB, v = AC.
# In tích vô hướng u·v, tích có hướng u×v và loại góc BAC (NHON / VUONG / TU theo dấu u·v).
# Số nguyên Python không tràn; bản C++ cần long long (tích tới 8·10^18).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("QUANSAT.INP"):
        sys.stdin = open("QUANSAT.INP", "r")
        sys.stdout = open("QUANSAT.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        xa, ya, xb, yb, xc, yc = map(int, data[1 + 6 * k: 7 + 6 * k])
        ux, uy = xb - xa, yb - ya  # @vec
        vx, vy = xc - xa, yc - ya
        dot = ux * vx + uy * vy  # @dot
        cross = ux * vy - uy * vx  # @cross
        loai = "NHON" if dot > 0 else ("VUONG" if dot == 0 else "TU")  # @goc
        out.append(f"{dot} {cross} {loai}")  # @in
    print("\n".join(out))


main()
