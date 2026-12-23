# E3. Kadane: đoạn con liên tiếp (khác rỗng) có tổng lớn nhất, in tổng và vị trí l r
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("KADANE.INP"):
        sys.stdin = open("KADANE.INP", "r")
        sys.stdout = open("KADANE.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1 : 1 + n]]

    # cur = tổng lớn nhất của đoạn KẾT THÚC tại i; best = tổng lớn nhất đã gặp
    cur, best = 0, a[0]
    start = best_l = best_r = 0
    for i in range(n):
        if cur < 0:  # đoạn cũ làm giảm tổng: bỏ, bắt đầu lại từ i
            cur = 0
            start = i  # @bat-dau-lai
        cur += a[i]  # @noi-tiep
        if cur > best:
            best = cur
            best_l, best_r = start, i  # @cap-nhat
    print(best)
    print(best_l + 1, best_r + 1)  # @in-kq


main()
