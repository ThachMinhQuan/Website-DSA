# H18. Chở hàng: chở nhiều nhất có thể nhưng không quá K tấn từ kho 1 tới kho n, tổng cước nhỏ nhất.
# Tuyến u → v chở tối đa c tấn, cước w mỗi tấn. Luồng chi phí nhỏ nhất bằng "đường tăng rẻ nhất":
# mỗi lượt tìm đường rẻ nhất trên đồ thị dư (cạnh ngược có cước −w, nên dùng SPFA/Bellman-Ford),
# đẩy theo đó nhiều nhất có thể (cạnh hẹp nhất, không vượt phần còn thiếu của K).
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("CHOHANG.INP"):
        sys.stdin = open("CHOHANG.INP", "r")
        sys.stdout = open("CHOHANG.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, K = data[0], data[1], data[2]
    adj = [[] for _ in range(n + 1)]
    to = []
    cap = []
    cost = []
    for i in range(m):
        u, v, c, w = data[3 + 4 * i: 7 + 4 * i]
        adj[u].append(len(to))
        to.append(v)
        cap.append(c)
        cost.append(w)
        adj[v].append(len(to))
        to.append(u)
        cap.append(0)
        cost.append(-w)  # cạnh ngược: trả lại cước
    INF = float("inf")
    flow = 0
    total = 0
    while flow < K:
        dist = [INF] * (n + 1)
        pe = [-1] * (n + 1)
        inq = [False] * (n + 1)
        dist[1] = 0  # @spfa
        q = deque([1])
        inq[1] = True
        while q:
            u = q.popleft()
            inq[u] = False
            du = dist[u]
            for e in adj[u]:
                v = to[e]
                if cap[e] > 0 and du + cost[e] < dist[v]:
                    dist[v] = du + cost[e]  # @noi
                    pe[v] = e
                    if not inq[v]:
                        inq[v] = True
                        q.append(v)
        if dist[n] == INF:
            break  # @het
        f = K - flow
        v = n
        while v != 1:
            f = min(f, cap[pe[v]])  # @nut-chai
            v = to[pe[v] ^ 1]
        v = n
        while v != 1:
            cap[pe[v]] -= f  # @day
            cap[pe[v] ^ 1] += f
            v = to[pe[v] ^ 1]
        flow += f
        total += f * dist[n]
    print(flow, total)  # @in


main()
