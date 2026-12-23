# D2. Xếp phòng ít nhất: sắp cuộc họp theo giờ bắt đầu; heap nhỏ nhất giữ giờ rảnh của các phòng đang dùng.
import heapq
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("XEPPHONG.INP"):
        sys.stdin = open("XEPPHONG.INP", "r")
        sys.stdout = open("XEPPHONG.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    meetings = sorted(zip(map(int, data[1 : 2 * n + 1 : 2]), map(int, data[2 : 2 * n + 2 : 2])))  # @sap-xep
    free_at = []  # giờ rảnh của từng phòng
    for s, e in meetings:
        if free_at and free_at[0] <= s:
            heapq.heapreplace(free_at, e)  # @dung-lai
        else:
            heapq.heappush(free_at, e)  # @dat-phong
    print(len(free_at))  # @in-kq


main()
