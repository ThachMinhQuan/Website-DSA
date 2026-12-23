# G13. Mê cung đổi điểm: Bellman-Ford trên đồ thị có cạnh âm, phát hiện chu trình âm.
# Sau n - 1 vòng giãn mọi cạnh, khoảng cách đã đúng nếu không có chu trình âm đi tới được.
# Cạnh nào vẫn còn giãn được thì đầu cuối của nó bị chu trình âm ảnh hưởng: loang ra mọi đỉnh nó tới được.
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("DOIDIEM.INP"):
        sys.stdin = open("DOIDIEM.INP", "r")
        sys.stdout = open("DOIDIEM.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, s = data[0], data[1], data[2]
    edges = []
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[3 + 3 * i], data[4 + 3 * i], data[5 + 3 * i]
        edges.append((u, v, w))
        adj[u].append(v)
    INF = float("inf")
    dist = [INF] * (n + 1)
    dist[s] = 0  # @goc
    for _ in range(n - 1):
        changed = False
        for u, v, w in edges:
            du = dist[u]
            if du != INF and du + w < dist[v]:
                dist[v] = du + w  # @gian
                changed = True
        if not changed:
            break  # @dung-som
    # Vòng thứ n: cạnh nào còn giãn được thì có chu trình âm phía trước.
    neg = [False] * (n + 1)
    q = deque()
    for u, v, w in edges:
        if dist[u] != INF and dist[u] + w < dist[v] and not neg[v]:
            neg[v] = True  # @con-giam
            q.append(v)
    while q:
        u = q.popleft()
        for v in adj[u]:
            if not neg[v]:
                neg[v] = True  # @lan
                q.append(v)
    out = []
    for v in range(1, n + 1):
        if neg[v]:
            out.append("-INF")  # @in
        elif dist[v] == INF:
            out.append("INF")
        else:
            out.append(str(dist[v]))
    print(" ".join(out))


main()
