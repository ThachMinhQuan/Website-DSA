# D8. Mã Huffman: luôn ghép hai cây có tần suất nhỏ nhất; tổng các lần ghép = tổng độ dài mã
import heapq
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("HUFFMAN.INP"):
        sys.stdin = open("HUFFMAN.INP", "r")
        sys.stdout = open("HUFFMAN.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    pq = [int(x) for x in data[1 : 1 + n]]
    heapq.heapify(pq)  # @khoi-tao
    total = 0
    while len(pq) > 1:
        x = heapq.heappop(pq)
        y = heapq.heappop(pq)  # @lay-hai
        total += x + y  # mọi ký tự trong hai cây dài thêm 1 bit
        heapq.heappush(pq, x + y)  # @ghep
    print(total)  # @in-kq


main()
