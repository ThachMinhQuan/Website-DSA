# C11. Nhân hai số lớn bằng Karatsuba, O(n^1.585)
# a = a1·10^k + a0;  a·b = z2·10^(2k) + z1·10^k + z0,
# z0 = a0·b0, z2 = a1·b1, z1 = (a0 + a1)(b0 + b1) − z0 − z2. Nhân trên hệ số, nhớ một lần ở cuối.
import os
import sys

NGUONG = 32  # đoạn ngắn thì nhân tay nhanh hơn


def naive(a, b):
    c = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        if x:
            for j, y in enumerate(b):
                c[i + j] += x * y
    return c


def karatsuba(a, b):  # a, b cùng độ dài n; trả về độ dài 2n − 1
    n = len(a)
    if n <= NGUONG:
        return naive(a, b)  # @co-so
    k = n // 2
    a0, a1, b0, b1 = a[:k], a[k:], b[:k], b[k:]  # @chia
    z0 = karatsuba(a0, b0)
    z2 = karatsuba(a1, b1)
    sa = a1[:]
    sb = b1[:]
    for i in range(k):
        sa[i] += a0[i]
        sb[i] += b0[i]
    z1 = karatsuba(sa, sb)  # @z1
    for i in range(len(z0)):
        z1[i] -= z0[i]
    for i in range(len(z2)):
        z1[i] -= z2[i]  # @tru
    c = [0] * (2 * n - 1)
    for i, v in enumerate(z0):
        c[i] += v
    for i, v in enumerate(z1):
        c[i + k] += v
    for i, v in enumerate(z2):
        c[i + 2 * k] += v  # @gop
    return c


def main():
    # @file-io-begin
    if os.path.exists("NHANLON.INP"):
        sys.stdin = open("NHANLON.INP", "r")
        sys.stdout = open("NHANLON.OUT", "w")
    # @file-io-end
    x, y = sys.stdin.read().split()[:2]
    n = max(len(x), len(y))
    a = [int(ch) for ch in reversed(x)] + [0] * (n - len(x))  # hàng đơn vị ở chỉ số 0
    b = [int(ch) for ch in reversed(y)] + [0] * (n - len(y))
    c = karatsuba(a, b)
    digits = []
    carry = 0
    i = 0
    while i < len(c) or carry:
        cur = carry + (c[i] if i < len(c) else 0)
        digits.append(cur % 10)
        carry = cur // 10  # @nho
        i += 1
    while len(digits) > 1 and digits[-1] == 0:
        digits.pop()
    print("".join(map(str, reversed(digits))))  # @in-kq


main()
