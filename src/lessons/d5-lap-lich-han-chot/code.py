# D5. Lập lịch có hạn chót: xét việc theo hạn tăng dần, heap nhỏ nhất giữ tiền thưởng các việc đang chọn
import heapq
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("HANCHOT.INP"):
        sys.stdin = open("HANCHOT.INP", "r")
        sys.stdout = open("HANCHOT.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    jobs = sorted((int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n))  # @sap-xep

    chosen = []  # heap nhỏ nhất: đỉnh là việc thưởng ít nhất đang chọn
    for d, p in jobs:
        heapq.heappush(chosen, p)  # @chon
        if len(chosen) > d:
            heapq.heappop(chosen)  # @bo-kem
    print(sum(chosen))  # @in-kq


main()
