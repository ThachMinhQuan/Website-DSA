# H17. Chặn dịch: đóng một số tuyến xe một chiều (tuyến i tốn c_i) để không còn đường từ 1 tới n, tốn ít nhất.
# Lát cắt nhỏ nhất = luồng cực đại (định lý max-flow min-cut). Tính luồng bằng Dinic (như H16, cạnh có hướng).
# Hết đường tăng: S = các thành phố đi tới được từ 1 trên đồ thị dư. Tuyến nào đi từ S ra ngoài S đều đã đầy,
# tổng sức chứa của chúng đúng bằng luồng: đóng đúng các tuyến đó.
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("CHANDICH.INP"):
        sys.stdin = open("CHANDICH.INP", "r")
        sys.stdout = open("CHANDICH.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [[] for _ in range(n + 1)]
    to = []
    cap = []
    U = [0] * m
    V = [0] * m
    for i in range(m):
        U[i], V[i], c = data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]
        adj[U[i]].append(len(to))
        to.append(V[i])
        cap.append(c)
        adj[V[i]].append(len(to))
        to.append(U[i])
        cap.append(0)
    s, t = 1, n
    flow = 0
    while True:
        level = [-1] * (n + 1)
        level[s] = 0  # @bfs
        q = deque([s])
        while q:
            u = q.popleft()
            for e in adj[u]:
                if cap[e] > 0 and level[to[e]] < 0:
                    level[to[e]] = level[u] + 1
                    q.append(to[e])
        if level[t] < 0:
            break  # @het
        it = [0] * (n + 1)
        while True:
            path = []
            u = s
            while u != t:
                au = adj[u]
                i = it[u]
                lu = level[u] + 1
                while i < len(au) and not (cap[au[i]] > 0 and level[to[au[i]]] == lu):
                    i += 1
                it[u] = i
                if i == len(au):
                    if u == s:
                        break
                    level[u] = -1
                    e = path.pop()
                    u = to[e ^ 1]
                    it[u] += 1
                    continue
                e = au[i]
                path.append(e)
                u = to[e]
            if u != t:
                break
            f = min(cap[e] for e in path)
            for e in path:
                cap[e] -= f  # @day
                cap[e ^ 1] += f
            flow += f
    # Phía nguồn S của lát cắt: BFS trên đồ thị dư từ 1.
    in_s = [False] * (n + 1)
    in_s[s] = True
    q = deque([s])
    while q:
        u = q.popleft()
        for e in adj[u]:
            if cap[e] > 0 and not in_s[to[e]]:
                in_s[to[e]] = True  # @phia
                q.append(to[e])
    cut = [i + 1 for i in range(m) if in_s[U[i]] and not in_s[V[i]]]  # @cat
    print(flow)  # @in
    print(" ".join(map(str, [len(cut)] + cut)))


main()
