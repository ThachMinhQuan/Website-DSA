# A7. ƯCLN bằng thuật toán Euclid, BCNN = a / gcd * b
import os
import sys


def gcd_euclid(a, b):
    while b != 0:                         # @vong
        r = a % b                         # @du
        a = b                             # @doi
        b = r
    return a                              # @tra-ve


def main():
    # @file-io-begin
    if os.path.exists("UCLN.INP"):
        sys.stdin = open("UCLN.INP", "r")
        sys.stdout = open("UCLN.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        g = gcd_euclid(a, b)              # @main-g
        l = a // g * b                    # @bcnn
        out.append(f"{g} {l}")
    sys.stdout.write("\n".join(out) + "\n")


main()
