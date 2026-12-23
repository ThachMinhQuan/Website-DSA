# E18. Xâu nhị phân độ dài n "tốt" nếu không có hai chữ số 1 đứng liền nhau.
# In số xâu tốt và xâu tốt thứ k theo thứ tự từ điển (-1 nếu không có).
# c[m] = số xâu tốt độ dài m. Xây xâu từ trái sang: nếu đặt 0 còn c[...] xâu, k nằm trong nhóm đó thì đặt 0,
# không thì trừ k đi rồi đặt 1.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("THUK.INP"):
        sys.stdin = open("THUK.INP", "r")
        sys.stdout = open("THUK.OUT", "w")
    # @file-io-end
    n, k = map(int, sys.stdin.read().split()[:2])
    c = [0] * (n + 1)
    c[0] = 1
    if n >= 1:
        c[1] = 2
    for m in range(2, n + 1):
        c[m] = c[m - 1] + c[m - 2]  # @dem
    print(c[n])
    if k > c[n]:
        print(-1)
        return
    s = []
    prev_one = False
    for pos in range(n):
        if prev_one:
            s.append("0")
            prev_one = False  # @ep-0
            continue
        zero = c[n - pos - 1]  # số xâu tốt bắt đầu bằng tiền tố hiện tại + '0'
        if k <= zero:
            s.append("0")  # @chon-0
        else:
            k -= zero
            s.append("1")
            prev_one = True  # @chon-1
    print("".join(s))  # @in-kq


main()
