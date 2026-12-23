# H16. Băng thông: luồng cực đại từ s tới t trên mạng cáp hai chiều bằng Dinic.
# Cáp u – v băng thông c: cạnh u → v còn c và cạnh v → u còn c (cặp e, e ^ 1), dữ liệu đi chiều nào cũng được.
# Mỗi pha: BFS gán lớp level từ s; rồi tìm liên tục đường s → t chỉ đi từ lớp d sang d + 1 (đồ thị phân lớp),
# con trỏ it[u] bỏ qua cạnh đã hết hoặc dẫn vào ngõ cụt; hết đường thì sang pha mới. O(n² · m).
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("BANGTHONG.INP"):
        sys.stdin = open("BANGTHONG.INP", "r")
        sys.stdout = open("BANGTHONG.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, s, t = data[0], data[1], data[2], data[3]
    adj = [[] for _ in range(n + 1)]
    to = []
    cap = []
    for i in range(m):
        u, v, c = data[4 + 3 * i], data[5 + 3 * i], data[6 + 3 * i]
        adj[u].append(len(to))
        to.append(v)
        cap.append(c)
        adj[v].append(len(to))
        to.append(u)
        cap.append(c)
    flow = 0
    while True:
        level = [-1] * (n + 1)
        level[s] = 0  # @bfs
        q = deque([s])
        while q:
            u = q.popleft()
            for e in adj[u]:
                v = to[e]
                if cap[e] > 0 and level[v] < 0:
                    level[v] = level[u] + 1  # @lop
                    q.append(v)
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
                if i == len(au):  # ngõ cụt
                    if u == s:
                        break
                    level[u] = -1  # @lui
                    e = path.pop()
                    u = to[e ^ 1]
                    it[u] += 1
                    continue
                e = au[i]
                path.append(e)  # @tien
                u = to[e]
            if u != t:
                break
            f = min(cap[e] for e in path)
            for e in path:
                cap[e] -= f  # @day
                cap[e ^ 1] += f
            flow += f
    print(flow)  # @in


main()
