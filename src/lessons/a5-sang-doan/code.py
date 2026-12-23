# A5. Sàng trên đoạn [L, R]: dùng các số nguyên tố <= căn R để gạch hợp số trong đoạn
import math
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("SANGDOAN.INP"):
        sys.stdin = open("SANGDOAN.INP", "r")
        sys.stdout = open("SANGDOAN.OUT", "w")
    # @file-io-end
    L, R = map(int, sys.stdin.read().split())
    # Bước 1: sàng thường đến căn R để có các số nguyên tố nhỏ
    lim = math.isqrt(R)
    small = bytearray([1]) * (lim + 1)
    primes = []                                  # @nt-nho
    for i in range(2, lim + 1):
        if small[i]:
            primes.append(i)
            small[i * i::i] = bytes(len(range(i * i, lim + 1, i)))
    # Bước 2: seg[x - L] = 1 nếu x chưa bị gạch
    seg = bytearray([1]) * (R - L + 1)           # @khoi-tao
    for p in primes:                             # @vong-p
        start = max(p * p, (L + p - 1) // p * p)  # @boi-dau
        # gạch start, start + p, ... trong một lệnh gán lát cắt
        seg[start - L::p] = bytes(len(range(start - L, R - L + 1, p)))  # @vong-x @gach
    if L == 1: seg[0] = 0                        # @so-1
    print(sum(seg))                              # @dem


main()
