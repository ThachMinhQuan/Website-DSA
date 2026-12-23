# G6. Chia đội: kiểm tra đồ thị hai phía bằng BFS tô hai màu; nếu không được thì chỉ ra một chu trình lẻ.
# BFS tô màu theo tính chẵn lẻ của khoảng cách. Cạnh u – v cùng màu nghĩa là dist[u] = dist[v]:
# leo hai đỉnh lên theo cha cho tới khi gặp nhau, được hai đường dài bằng nhau, cộng cạnh u – v là chu trình lẻ.
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("CHIADOI.INP"):
        sys.stdin = open("CHIADOI.INP", "r")
        sys.stdout = open("CHIADOI.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = data[2 + 2 * i], data[3 + 2 * i]
        adj[u].append(v)
        adj[v].append(u)
    col = [0] * (n + 1)
    par = [0] * (n + 1)
    bu = bv = 0  # cạnh xung đột (nếu có)
    for s in range(1, n + 1):
        if bu:
            break
        if col[s]:
            continue
        col[s] = 1  # @goc
        q = deque([s])
        while q and not bu:
            u = q.popleft()  # @lay
            for v in adj[u]:
                if not col[v]:
                    col[v] = 3 - col[u]  # @to
                    par[v] = u
                    q.append(v)
                elif col[v] == col[u]:
                    bu = u  # @xung-dot
                    bv = v
                    break
    if not bu:
        print("YES")
        print(*col[1:])  # @in-mau
        return
    # u, v cùng tầng BFS: leo đồng thời tới tổ tiên chung
    a, b = [], []
    x, y = bu, bv
    while x != y:
        a.append(x)  # @leo
        b.append(y)
        x = par[x]
        y = par[y]
    a.append(x)
    a.extend(reversed(b))
    print("NO")
    print(len(a))  # @in-chu-trinh
    print(*a)


main()
