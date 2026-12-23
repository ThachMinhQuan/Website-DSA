# B11. Cửa sổ trượt: đoạn dài nhất có tổng ≤ S và số đoạn có tổng ≤ S (mọi a_i ≥ 0)
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("CUASO.INP"):
        sys.stdin = open("CUASO.INP", "r")
        sys.stdout = open("CUASO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, S = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    total = count = best = l = 0
    for r in range(n):
        total += a[r]  # @them-phai
        while total > S:  # @co-trai
            total -= a[l]
            l += 1
        best = max(best, r - l + 1)  # @cap-nhat
        count += r - l + 1  # mọi đoạn [x, r] với l <= x <= r đều có tổng <= S
    print(best)  # @in-kq
    print(count)


main()
