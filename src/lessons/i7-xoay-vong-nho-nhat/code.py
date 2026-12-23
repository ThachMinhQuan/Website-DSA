# I7. Vòng hạt: cắt vòng tròn n hạt ở một chỗ để đọc theo chiều kim đồng hồ được xâu nhỏ nhất (thứ tự từ điển).
# Hai ứng viên i, j (vị trí bắt đầu) so từng ký tự thứ k. Gặp s[i+k] > s[j+k] thì mọi vị trí i, i+1, …, i+k
# đều thua (vị trí i+d thua j+d) nên i nhảy tới i+k+1; ngược lại thì j nhảy. Mỗi lần nhảy loại ít nhất
# k + 1 vị trí, mỗi vị trí bị loại một lần: tổng O(n). Đáp án là vị trí nhỏ nhất cho xâu nhỏ nhất.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("VONGHAT.INP"):
        sys.stdin = open("VONGHAT.INP", "r")
        sys.stdout = open("VONGHAT.OUT", "w")
    # @file-io-end
    s = sys.stdin.readline().strip()
    n = len(s)
    ss = s + s  # tránh phép % trong vòng lặp
    i, j, k = 0, 1, 0
    while i < n and j < n and k < n:
        a, b = ss[i + k], ss[j + k]
        if a == b:
            k += 1  # @bang
        else:
            if a > b:
                i = i + k + 1  # @loai
            else:
                j = j + k + 1
            if i == j:
                j += 1
            k = 0
    start = min(i, j)
    print(start + 1)  # @in
    print(ss[start:start + n])


main()
