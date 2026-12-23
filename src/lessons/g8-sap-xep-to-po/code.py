# G8. Lịch học: sắp xếp tô pô theo Kahn, luôn chọn môn có số nhỏ nhất đang đủ điều kiện.
# indeg[v] = số môn tiên quyết của v chưa học. Môn có indeg = 0 thì học được ngay.
# Dùng hàng đợi ưu tiên (heapq, min-heap) để thứ tự in ra là nhỏ nhất theo thứ tự từ điển.
import heapq
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("LICHHOC.INP"):
        sys.stdin = open("LICHHOC.INP", "r")
        sys.stdout = open("LICHHOC.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)
    for i in range(m):
        u, v = data[2 + 2 * i], data[3 + 2 * i]
        adj[u].append(v)
        indeg[v] += 1
    pq = []
    for u in range(1, n + 1):
        if indeg[u] == 0:
            pq.append(u)  # @nguon
    heapq.heapify(pq)
    order = []
    while pq:
        u = heapq.heappop(pq)  # @lay
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1  # @giam
            if indeg[v] == 0:
                heapq.heappush(pq, v)  # @them
    # Còn môn chưa học được: các môn đó chờ nhau thành vòng.
    if len(order) < n:
        print(-1)  # @co-vong
        return
    print(" ".join(map(str, order)))  # @in


main()
