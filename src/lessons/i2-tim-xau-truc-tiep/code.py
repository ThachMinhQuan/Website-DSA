# I2. Tìm mẫu: đếm và liệt kê mọi vị trí mẫu P xuất hiện trong chuỗi gen T (được phép chồng lên nhau).
# Cách trực tiếp: đặt P ở từng vị trí i = 0..n − m, so từng ký tự từ trái sang; lệch thì dừng sớm,
# so hết m ký tự thì ghi vị trí i + 1. Trường hợp xấu nhất O(n · m) (ví dụ T = aaaa…, P = aa…ab).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("TIMMAU.INP"):
        sys.stdin = open("TIMMAU.INP", "r")
        sys.stdout = open("TIMMAU.OUT", "w")
    # @file-io-end
    t, p = sys.stdin.read().split()
    n, m = len(t), len(p)
    pos = []
    for i in range(n - m + 1):
        j = 0  # @dat
        while j < m and t[i + j] == p[j]:
            j += 1  # @so
        if j == m:
            pos.append(i + 1)  # @khop
    print(len(pos))  # @in
    if pos:
        print(" ".join(map(str, pos)))


main()
