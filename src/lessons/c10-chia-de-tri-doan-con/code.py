# C10. Đoạn con có tổng lớn nhất bằng chia để trị, O(n log n)
# Đáp án của [l, r] là max của: đáp án nửa trái, đáp án nửa phải, đoạn tốt nhất vắt qua giữa
import os
import sys
from itertools import accumulate


def main():
    # @file-io-begin
    if os.path.exists("DOANCON.INP"):
        sys.stdin = open("DOANCON.INP", "r")
        sys.stdout = open("DOANCON.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = list(map(int, data[1 : n + 1]))

    def best(l, r):
        if l == r:
            return a[l]  # @co-so
        m = (l + r) // 2
        left, right = best(l, m), best(m + 1, r)  # @chia
        # hậu tố tốt nhất của [l, m]: cộng dồn từ m lùi về l (accumulate chạy nhanh hơn vòng for)
        suf_l = max(accumulate(reversed(a[l : m + 1])))  # @trai-giua
        # tiền tố tốt nhất của [m + 1, r]
        pre_r = max(accumulate(a[m + 1 : r + 1]))  # @phai-giua
        return max(left, right, suf_l + pre_r)  # @gop

    print(best(0, n - 1))  # @in-kq


main()
