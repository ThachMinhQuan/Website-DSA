# G16. Cáp quang từ trạm 1: cây khung nhỏ nhất bằng Prim (heap), in kèm cha của mỗi làng trong cây.
# Cây lớn dần từ làng 1. best[v] = cạnh rẻ nhất nối v với phần cây đã có; heap cho ra v có best nhỏ nhất.
# Một làng có thể nằm trong heap nhiều lần (bản cũ): lấy ra mà đã vào cây thì bỏ qua.
import heapq
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("CAPQUANG.INP"):
        sys.stdin = open("CAPQUANG.INP", "r")
        sys.stdout = open("CAPQUANG.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [[] for _ in range(n + 1)]  # (làng kề, chi phí)
    for i in range(m):
        u, v, w = data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]
        adj[u].append((v, w))
        adj[v].append((u, w))
    INF = float("inf")
    best = [INF] * (n + 1)
    par = [0] * (n + 1)
    in_tree = [False] * (n + 1)
    best[1] = 0  # @goc
    pq = [(0, 1)]  # (chi phí, làng)
    total = 0
    cnt = 0
    while pq:
        d, u = heapq.heappop(pq)  # @lay
        if in_tree[u]:
            continue  # @bo-qua
        in_tree[u] = True  # @them
        total += d
        cnt += 1
        for v, w in adj[u]:
            if not in_tree[v] and w < best[v]:
                best[v] = w  # @cap-nhat
                par[v] = u
                heapq.heappush(pq, (w, v))
    if cnt < n:
        print(-1)  # @in
        return
    print(total)
    if n > 1:
        print(" ".join(map(str, par[2:])))


main()
