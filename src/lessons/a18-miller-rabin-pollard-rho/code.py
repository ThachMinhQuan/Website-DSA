# A18. Phân tích số tới 10^18: Miller-Rabin kiểm tra nguyên tố, Pollard rho tìm một ước
import os
import sys
from math import gcd

BASES = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)  # đủ cho mọi n < 3,3·10^24


def is_prime(n):
    if n < 2:
        return False
    for p in BASES:
        if n % p == 0:
            return n == p                     # @mr-nho
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2; s += 1                       # @mr-tach
    for a in BASES:                           # @mr-co-so
        x = pow(a, d, n)                      # @mr-mu
        if x == 1 or x == n - 1:
            continue                          # @mr-qua
        ok = False
        for _ in range(s - 1):
            x = x * x % n                     # @mr-binh-phuong
            if x == n - 1:
                ok = True
                break
        if not ok:
            return False                      # @mr-hop-so
    return True                               # @mr-nguyen-to


def rho(n):
    # Trả về một ước thật sự của hợp số n (Floyd: rùa đi 1 bước, thỏ đi 2 bước)
    if n % 2 == 0:
        return 2
    c = 0
    while True:
        c += 1                                # @rho-chon
        x = y = 2
        d = 1
        while d == 1:
            x = (x * x + c) % n; y = (y * y + c) % n; y = (y * y + c) % n  # @rho-buoc
            d = gcd(x - y, n)                 # @rho-gcd
        if d != n:
            return d                          # @rho-tim-thay


def factor(n, out):
    if n == 1:
        return
    if is_prime(n):
        out.append(n)                         # @pt-nt
        return
    d = rho(n)
    factor(d, out)                            # @pt-chia
    factor(n // d, out)


def main():
    # @file-io-begin
    if os.path.exists("PHANTICHLON.INP"):
        sys.stdin = open("PHANTICHLON.INP", "r")
        sys.stdout = open("PHANTICHLON.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for n in map(int, data[1:1 + q]):
        if n == 1:
            out.append("1")
            continue
        f = []
        factor(n, f)
        f.sort()
        parts = []
        i = 0
        while i < len(f):                     # @in-kq
            j = i
            while j < len(f) and f[j] == f[i]:
                j += 1
            parts.append(str(f[i]) + (f"^{j - i}" if j - i > 1 else ""))
            i = j
        out.append(" * ".join(parts))
    sys.stdout.write("\n".join(out) + "\n")


main()
