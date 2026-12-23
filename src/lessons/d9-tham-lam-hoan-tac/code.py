# D9. Tham lam có hoàn tác: mua bán cổ phiếu, mỗi ngày mua 1, bán 1 hoặc không làm gì
import heapq
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("COPHIEU.INP"):
        sys.stdin = open("COPHIEU.INP", "r")
        sys.stdout = open("COPHIEU.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    pq = []  # các giá "có thể mua"
    profit = 0
    for i in range(n):
        p = int(data[1 + i])
        if pq and pq[0] < p:
            profit += p - pq[0]  # bán hôm nay, mua ở giá rẻ nhất còn lại
            heapq.heappop(pq)  # @ban
            heapq.heappush(pq, p)  # @hoan-tac
        heapq.heappush(pq, p)  # @mua
    print(profit)  # @in-kq


main()
