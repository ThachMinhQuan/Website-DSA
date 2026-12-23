# E21. Dãy con tăng ngặt có tổng lớn nhất. dp[i] = a[i] + max{ dp[j] : j < i, a[j] < a[i] } (max rỗng = 0).
# Vòng lặp j tốn O(n^2). Thay bằng cây Fenwick lưu max dp theo thứ hạng giá trị: hỏi max trên các hạng < hạng a[i].
import os
import sys
from bisect import bisect_left


def main():
    # @file-io-begin
    if os.path.exists("TANGMAX.INP"):
        sys.stdin = open("TANGMAX.INP", "r")
        sys.stdout = open("TANGMAX.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1 : n + 1]]
    vals = sorted(set(a))  # nén giá trị: hạng 1..m theo thứ tự tăng
    m = len(vals)
    fw = [0] * (m + 1)  # fw[r] = max dp trên đoạn hạng (r - lowbit(r), r]

    def query(r):  # max dp trên các hạng 1..r
        best = 0
        while r > 0:
            if fw[r] > best:
                best = fw[r]
            r &= r - 1
        return best

    def update(r, v):  # hạng r có thêm giá trị v
        while r <= m:
            if fw[r] < v:
                fw[r] = v
            r += r & -r

    ans = 0
    for x in a:
        r = bisect_left(vals, x) + 1
        best = query(r - 1)  # @truy-van
        dp = x + best  # @tinh
        update(r, dp)  # @cap-nhat
        if dp > ans:
            ans = dp
    print(ans)  # @in-kq


main()
