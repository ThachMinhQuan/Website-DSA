# B7. Tìm kiếm nhị phân theo đáp án: độ dài L lớn nhất để cắt được ít nhất m khúc
import os
import sys


def count_pieces(a, L):
    # Số khúc dài đúng L cắt được (phần thừa bỏ đi)
    return sum(x // L for x in a)              # @dem-khuc


def main():
    # @file-io-begin
    if os.path.exists("CATGO.INP"):
        sys.stdin = open("CATGO.INP", "r")
        sys.stdout = open("CATGO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    # count_pieces giảm dần theo L: các L đạt yêu cầu là một đoạn đầu 1..ans
    lo, hi, ans = 1, max(a), 0
    while lo <= hi:                            # @vong
        mid = (lo + hi) // 2                   # @giua
        if count_pieces(a, mid) >= m:          # @kiem-tra
            ans = mid                          # @dat
            lo = mid + 1
        else:
            hi = mid - 1                       # @khong-dat
    print(ans)                                 # @in-kq


main()
