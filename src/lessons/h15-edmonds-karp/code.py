# H15. Tiếp nước: luồng cực đại từ trạm 1 tới trạm n bằng Edmonds-Karp (Ford-Fulkerson + BFS).
# Mỗi ống u → v sức chứa c thành cạnh xuôi (còn c) và cạnh ngược (còn 0), cặp cạnh e và e ^ 1.
# Lặp: BFS trên đồ thị dư tìm đường ngắn nhất (ít ống nhất) từ 1 tới n; đẩy theo đó lượng bằng cạnh hẹp nhất.
# Đẩy qua e thì cạnh dư e giảm, cạnh ngược e ^ 1 tăng (cho phép "rút lại" nước đã đẩy). O(n · m²).
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("TIEPNUOC.INP"):
        sys.stdin = open("TIEPNUOC.INP", "r")
        sys.stdout = open("TIEPNUOC.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [[] for _ in range(n + 1)]
    to = []
    cap = []
    for i in range(m):
        u, v, c = data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]
        adj[u].append(len(to))
        to.append(v)
        cap.append(c)
        adj[v].append(len(to))
        to.append(u)
        cap.append(0)
    flow = 0
    while True:
        pe = [-1] * (n + 1)
        pe[1] = -2  # @bfs
        q = deque([1])
        while q and pe[n] == -1:
            u = q.popleft()
            for e in adj[u]:
                v = to[e]
                if cap[e] > 0 and pe[v] == -1:
                    pe[v] = e  # @tham
                    q.append(v)
        if pe[n] == -1:
            break  # @khong-duong
        f = float("inf")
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
    print(flow)  # @in


main()
