# H14. Dọn rác: mỗi ô có rác là một cạnh (hàng r, cột c); một lượt quét dọn sạch cả một hàng hoặc một cột.
# Số lượt ít nhất = phủ đỉnh nhỏ nhất = cặp ghép lớn nhất (định lý König).
# Ghép bằng Hopcroft-Karp: mỗi pha BFS chia lớp từ mọi hàng còn trống, rồi DFS (bằng ngăn xếp) chỉ đi theo
# lớp tăng dần để tìm nhiều đường tăng ngắn nhất cùng lúc. O(m √(R + C)).
# Dựng phủ: Z = đỉnh đi tới được từ hàng trống theo đường luân phiên; phủ = (hàng ngoài Z) ∪ (cột trong Z).
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("DONRAC.INP"):
        sys.stdin = open("DONRAC.INP", "r")
        sys.stdout = open("DONRAC.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    R, C, m = data[0], data[1], data[2]
    adj = [[] for _ in range(R + 1)]
    for i in range(m):
        adj[data[3 + 2 * i]].append(data[4 + 2 * i])
    INF = float("inf")
    ml = [0] * (R + 1)
    mr = [0] * (C + 1)
    dist = [INF] * (R + 1)
    matched = 0
    while True:
        q = deque()
        for u in range(1, R + 1):
            if not ml[u]:
                dist[u] = 0  # @lop
                q.append(u)
            else:
                dist[u] = INF
        found = False
        while q:
            u = q.popleft()
            du = dist[u] + 1
            for v in adj[u]:
                w = mr[v]
                if not w:
                    found = True
                elif dist[w] == INF:
                    dist[w] = du  # @bfs
                    q.append(w)
        if not found:
            break
        it = [0] * (R + 1)
        for root in range(1, R + 1):
            if ml[root]:
                continue
            st = [root]
            while st:
                u = st[-1]
                au = adj[u]
                if it[u] == len(au):
                    dist[u] = INF  # @that-bai
                    st.pop()
                    continue
                v = au[it[u]]
                it[u] += 1
                w = mr[v]
                if not w:
                    cur = v  # @tang
                    for x in reversed(st):
                        prev = ml[x]
                        ml[x] = cur
                        mr[cur] = x
                        cur = prev
                    matched += 1
                    break
                if dist[w] == dist[u] + 1:
                    st.append(w)  # @doi
    # König: đi luân phiên từ các hàng trống (hàng → cột theo cạnh bất kỳ, cột → hàng theo cạnh ghép).
    zl = [False] * (R + 1)
    zr = [False] * (C + 1)
    q = deque()
    for u in range(1, R + 1):
        if not ml[u]:
            zl[u] = True
            q.append(u)
    while q:
        u = q.popleft()
        for v in adj[u]:
            if zr[v]:
                continue
            zr[v] = True  # @konig
            w = mr[v]
            if w and not zl[w]:
                zl[w] = True
                q.append(w)
    rows = [u for u in range(1, R + 1) if not zl[u]]  # @phu
    cols = [v for v in range(1, C + 1) if zr[v]]
    print(matched)  # @in
    print(" ".join(map(str, [len(rows)] + rows)))
    print(" ".join(map(str, [len(cols)] + cols)))


main()
