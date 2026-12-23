# E4. Dãy con tăng ngặt dài nhất, O(n log n): tails[k] = phần tử cuối nhỏ nhất của dãy tăng dài k+1
import os
import sys
from bisect import bisect_left


def main():
    # @file-io-begin
    if os.path.exists("LIS.INP"):
        sys.stdin = open("LIS.INP", "r")
        sys.stdout = open("LIS.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    tails = []  # luôn tăng ngặt
    for i in range(n):
        x = int(data[1 + i])
        k = bisect_left(tails, x)  # @tim
        if k == len(tails):
            tails.append(x)  # @them
        else:
            tails[k] = x  # @thay
    print(len(tails))  # @in-kq


main()
