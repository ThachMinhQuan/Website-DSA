# G11. Dijkstra dùng hàng đợi ưu tiên, đồ thị có hướng, trọng số không âm
import heapq
import os
import sys

INF = float("inf")


def main():
    # @file-io-begin
    if os.path.exists("DUONGDI.INP"):
        sys.stdin = open("DUONGDI.INP", "r")
        sys.stdout = open("DUONGDI.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, m, s = int(data[0]), int(data[1]), int(data[2])
    adj = [[] for _ in range(n + 1)]                    # adj[u] gồm các cặp (v, w)
    for i in range(m):
        u, v, w = int(data[3 + 3 * i]), int(data[4 + 3 * i]), int(data[5 + 3 * i])
        adj[u].append((v, w))

    dist = [INF] * (n + 1)
    done = [False] * (n + 1)                            # done[u]: dist[u] đã chốt
    pq = []                                             # heapq là heap nhỏ nhất: pq[0] là cặp nhỏ nhất
    dist[s] = 0                                         # @khoi-tao
    heapq.heappush(pq, (0, s))                          # @khoi-tao
    while pq:                                           # @vong-lap
        d, u = heapq.heappop(pq)                        # @lay-dinh
        if done[u]: continue                            # @bo-qua
        done[u] = True                                  # @chot
        for v, w in adj[u]:                             # @duyet-canh
            if dist[u] + w < dist[v]:                   # @gian
                dist[v] = dist[u] + w                   # @cap-nhat
                heapq.heappush(pq, (dist[v], v))        # @cap-nhat
    out = " ".join(str(-1 if dist[v] == INF else dist[v]) for v in range(1, n + 1))  # @in-kq
    sys.stdout.write(out + "\n")


main()
