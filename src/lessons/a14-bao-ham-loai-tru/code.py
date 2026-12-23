# A14. Bao hàm loại trừ: đếm số trong [1, N] chia hết cho ít nhất một số a_i
import os
import sys
from math import gcd


def main():
    # @file-io-begin
    if os.path.exists("BAOHAM.INP"):
        sys.stdin = open("BAOHAM.INP", "r")
        sys.stdout = open("BAOHAM.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    N, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + k]))
    ans = 0
    # Mỗi mặt nạ khác 0 là một tập con S của {a_0, ..., a_{k-1}} (bit i bật: có a_i)
    for mask in range(1, 1 << k):                 # @vong-mask
        l = 1  # BCNN các số trong S
        over = False
        for i in range(k):
            if not (mask >> i & 1):                # @chon
                continue
            g = gcd(l, a[i])
            if l // g > N // a[i]:                 # @tran
                over = True
                break
            l = l // g * a[i]                      # @bcnn
        if over:
            continue  # BCNN > N: không có bội nào trong [1, N]
        cnt = N // l                               # @dem
        if bin(mask).count("1") % 2 == 1:
            ans += cnt                             # @cong
        else:
            ans -= cnt                             # @tru
    print(ans)                                     # @in-kq


main()
