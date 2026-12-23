# A9. Lũy thừa nhanh: a^b mod m bằng cách xét từng bit của b
import os
import sys


def power(a, b, m):
    res = 1 % m                           # @khoi-tao
    a %= m                                # @rut-gon
    while b > 0:                          # @vong
        if b & 1:                         # @bit
            res = res * a % m             # @nhan
        a = a * a % m                     # @binh-phuong
        b >>= 1                           # @dich
    return res                            # @tra-ve


def main():
    # @file-io-begin
    if os.path.exists("LUYTHUA.INP"):
        sys.stdin = open("LUYTHUA.INP", "r")
        sys.stdout = open("LUYTHUA.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        a, b, m = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
        out.append(str(power(a, b, m)))
    sys.stdout.write("\n".join(out) + "\n")


main()
