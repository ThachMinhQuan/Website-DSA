# D1. Chọn nhiều hoạt động nhất: sắp theo giờ kết thúc, lấy hoạt động nào không chồng lên hoạt động đã chọn
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("HOATDONG.INP"):
        sys.stdin = open("HOATDONG.INP", "r")
        sys.stdout = open("HOATDONG.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    starts = map(int, data[1 : 2 * n + 1 : 2])
    ends = map(int, data[2 : 2 * n + 2 : 2])
    act = sorted(zip(ends, starts))  # @sap-xep
    cnt = 0
    last_end = float("-inf")  # giờ kết thúc của hoạt động chọn gần nhất
    for e, s in act:
        if s < last_end:
            continue  # @bo
        cnt += 1
        last_end = e  # @chon
    print(cnt)  # @in-kq


main()
