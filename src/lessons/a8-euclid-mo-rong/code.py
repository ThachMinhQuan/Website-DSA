# A8. Euclid mở rộng: tìm x, y với a*x + b*y = gcd(a, b); dùng để tính nghịch đảo modulo
import os
import sys


# Trả về (g, x, y) với a*x + b*y = g = gcd(a, b).
def ext_gcd(a, b):
    if b == 0:                            # @dung
        return a, 1, 0                    # a*1 + 0*0 = a
    g, x1, y1 = ext_gcd(b, a % b)         # @goi
    x = y1                                # @gan-x
    y = x1 - (a // b) * y1                # @gan-y
    return g, x, y                        # @tra-ve


# Nghịch đảo của a theo modulo m, hoặc -1 nếu không tồn tại.
def inverse(a, m):
    g, x, y = ext_gcd(a, m)               # @inv-goi
    if g != 1: return -1                  # @inv-kiem
    return x % m                          # @inv-chuan


def main():
    # @file-io-begin
    if os.path.exists("NGHICHDAO.INP"):
        sys.stdin = open("NGHICHDAO.INP", "r")
        sys.stdout = open("NGHICHDAO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        a, m = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        out.append(str(inverse(a, m)))
    sys.stdout.write("\n".join(out) + "\n")


main()
