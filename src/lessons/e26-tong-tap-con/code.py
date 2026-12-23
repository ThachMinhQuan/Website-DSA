# E26. Đếm cặp i < j có a_i AND a_j = 0. a_j rời a_i  <=>  a_j là tập con của phần bù ~a_i.
# F[mask] = số phần tử là tập con của mask (QHĐ tổng trên tập con, SOS): lan theo từng bit,
# sau bước bit b, F[mask] đã cộng mọi tập con khác mask ở các bit 0..b. Tổng O(B * 2^B).
import os
import sys
from operator import add


def main():
    # @file-io-begin
    if os.path.exists("ROINHAU.INP"):
        sys.stdin = open("ROINHAU.INP", "r")
        sys.stdout = open("ROINHAU.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, B = int(data[0]), int(data[1])
    full = (1 << B) - 1
    a = [int(v) for v in data[2 : 2 + n]]
    F = [0] * (1 << B)
    for x in a:
        F[x] += 1  # @dem
    for b in range(B):
        h = 1 << b
        # các mask có bit b = 1 nằm thành từng khối dài h, ngay sau khối có bit b = 0 tương ứng
        for s in range(0, full + 1, 2 * h):
            F[s + h : s + 2 * h] = map(add, F[s + h : s + 2 * h], F[s : s + h])  # @cong
    total = 0
    zero = 0
    for x in a:
        total += F[full ^ x]  # @ghep
        if x == 0:
            zero += 1
    # total đếm cặp có thứ tự (i, j), kể cả i = j khi a_i = 0
    print((total - zero) // 2)  # @in-kq


main()
