# D7. Johnson hai máy: việc a <= b làm trước (a tăng dần), việc a > b làm sau (b giảm dần)
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("HAIMAY.INP"):
        sys.stdin = open("HAIMAY.INP", "r")
        sys.stdout = open("HAIMAY.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    early, late = [], []
    for i in range(n):
        a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        (early if a <= b else late).append((a, b))  # @chia-nhom
    early.sort()  # a tăng dần
    late.sort(key=lambda job: -job[1])  # b giảm dần
    order = early + late  # @sap-xep

    t1 = t2 = 0  # lúc máy 1, máy 2 rảnh
    for a, b in order:
        t1 += a  # @may-1
        t2 = max(t2, t1) + b  # @may-2
    print(t2)  # @in-kq


main()
