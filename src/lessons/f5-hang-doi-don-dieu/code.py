# F5. Min và max của mọi cửa sổ độ dài k. Mỗi deque giữ chỉ số các ứng viên còn có thể là min (max):
# cuối deque bỏ phần tử vô ích (cũ hơn mà không tốt hơn phần tử mới), đầu deque bỏ phần tử hết hạn
# (đã ra khỏi cửa sổ). Đầu deque luôn là đáp án. Mỗi chỉ số vào/ra một lần: O(n).
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("CUASO.INP"):
        sys.stdin = open("CUASO.INP", "r")
        sys.stdout = open("CUASO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2 : 2 + n]]
    mn, mx = deque(), deque()  # mn: a tăng dần từ đầu; mx: a giảm dần từ đầu
    lo, hi = [], []
    for i in range(n):
        x = a[i]
        while mn and a[mn[-1]] >= x: mn.pop()  # @bo-min
        mn.append(i)
        while mx and a[mx[-1]] <= x: mx.pop()  # @bo-max
        mx.append(i)
        # cửa sổ hiện tại là [i-k+1, i]: chỉ số <= i-k đã hết hạn
        if mn[0] <= i - k: mn.popleft()  # @het-han
        if mx[0] <= i - k:
            mx.popleft()
        if i >= k - 1: lo.append(a[mn[0]]); hi.append(a[mx[0]])  # @ghi
    print(*lo)  # @in-kq
    print(*hi)


main()
