# A16. Định lý thặng dư Trung Hoa: gộp dần các phương trình x ≡ r_i (mod m_i)
import os
import sys

sys.setrecursionlimit(10000)


def ext_gcd(a, b):
    # Euclid mở rộng (bài A8): trả về (g, x, y) với a*x + b*y = g
    if b == 0:
        return a, 1, 0
    g, x1, y1 = ext_gcd(b, a % b)
    return g, y1, x1 - (a // b) * y1


def merge(r, M, ri, mi):
    # Gộp x ≡ r (mod M) với x ≡ ri (mod mi). Trả về (r, M) mới hoặc None nếu vô nghiệm.
    g, p, _ = ext_gcd(M, mi)                     # @gop-gcd
    d = (ri - r) % mi  # cần M*t ≡ ri - r (mod mi)
    if d % g != 0:                               # @gop-kiem
        return None
    m2 = mi // g
    # (M/g) * t ≡ d/g (mod m2), và p là nghịch đảo của M/g theo modulo m2
    t = (d // g) * (p % m2) % m2                 # @gop-t
    x = M * t + r
    M = M // g * mi                              # @gop-x
    return x % M, M


def main():
    # @file-io-begin
    if os.path.exists("CRT.INP"):
        sys.stdin = open("CRT.INP", "r")
        sys.stdout = open("CRT.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    T = int(data[0])
    pos = 1
    out = []
    for _ in range(T):
        k = int(data[pos])
        pos += 1
        cur = (0, 1)  # x ≡ 0 (mod 1): mọi số nguyên
        for i in range(k):                       # @vong
            ri, mi = int(data[pos]), int(data[pos + 1])
            pos += 2
            if cur is not None:
                cur = merge(cur[0], cur[1], ri, mi)
        out.append(str(cur[0] if cur is not None else -1))  # @in-kq
    sys.stdout.write("\n".join(out) + "\n")


main()
