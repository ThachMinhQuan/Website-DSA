# H10. Vé xe: đi từ thành phố 1 tới n, mỗi con đường có giá vé; có K phiếu miễn phí, mỗi phiếu dùng cho một con đường.
# Đồ thị trạng thái nhiều lớp: trạng thái (k, v) = đang ở v, đã dùng k phiếu. Mỗi đường u–v giá w cho hai loại cạnh:
#   (k, u) → (k, v) giá w (trả tiền), và (k, u) → (k + 1, v) giá 0 (dùng phiếu, sang lớp sau).
# Dijkstra trên (K + 1) · n trạng thái; đáp án là min dist[k][n] với k = 0..K.
import heapq
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("VEXE.INP"):
        sys.stdin = open("VEXE.INP", "r")
        sys.stdout = open("VEXE.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, K = data[0], data[1], data[2]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[3 + 3 * i], data[4 + 3 * i], data[5 + 3 * i]
        adj[u].append((v, w))
        adj[v].append((u, w))
    INF = float("inf")
    dist = [[INF] * (n + 1) for _ in range(K + 1)]
    dist[0][1] = 0
    pq = [(0, 0, 1)]
    while pq:
        d, k, u = heapq.heappop(pq)  # @lay
        if d > dist[k][u]:
            continue  # @cu
        row = dist[k]
        nxt = dist[k + 1] if k < K else None
        for v, w in adj[u]:
            if d + w < row[v]:
                row[v] = d + w  # @tra
                heapq.heappush(pq, (d + w, k, v))
            if nxt is not None and d < nxt[v]:
                nxt[v] = d  # @ve
                heapq.heappush(pq, (d, k + 1, v))
    best = min(dist[k][n] for k in range(K + 1))
    print(-1 if best == INF else best)  # @in


main()
