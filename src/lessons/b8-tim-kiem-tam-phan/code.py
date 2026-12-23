# B8. Tìm kiếm tam phân trên hàm lồi: đặt trạm ở vị trí nguyên x để tổng w_i·|x − p_i| nhỏ nhất
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("TAMPHAN.INP"):
        sys.stdin = open("TAMPHAN.INP", "r")
        sys.stdout = open("TAMPHAN.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = [int(v) for v in data[1:1 + 2 * n:2]]
    w = [int(v) for v in data[2:2 + 2 * n:2]]
    pw = list(zip(p, w))

    def cost(x):
        return sum(wi * abs(x - pi) for pi, wi in pw)  # @ham

    lo, hi = min(p), max(p)
    while hi - lo >= 3:                                # @vong
        m1, m2 = lo + (hi - lo) // 3, hi - (hi - lo) // 3  # @chia-ba
        if cost(m1) <= cost(m2):
            hi = m2 - 1                                # @bo-phai
        else:
            lo = m1 + 1                                # @bo-trai
    best = min(cost(x) for x in range(lo, hi + 1))     # @duyet-cuoi
    print(best)                                        # @in-kq


main()
