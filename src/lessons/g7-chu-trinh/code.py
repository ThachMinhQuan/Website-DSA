# G7. Bế tắc: tìm một chu trình trong đồ thị có hướng bằng DFS ba màu.
# màu 0 = chưa thăm, 1 = đang trên đường đi (trong ngăn xếp), 2 = đã xong.
# Cạnh u -> v mà v đang màu 1 là cạnh ngược: đường v ~> u cộng cạnh đó khép thành vòng.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("BETAC.INP"):
        sys.stdin = open("BETAC.INP", "r")
        sys.stdout = open("BETAC.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        adj[data[2 + 2 * i]].append(data[3 + 2 * i])
    for a in adj:
        a.sort()
    color = [0] * (n + 1)
    par = [0] * (n + 1)
    it = [0] * (n + 1)
    cu = cv = 0
    for s in range(1, n + 1):
        if cu:
            break
        if color[s]:
            continue
        color[s] = 1  # @goc
        st = [s]
        while st and not cu:
            u = st[-1]
            if it[u] == len(adj[u]):
                color[u] = 2  # @xong
                st.pop()
                continue
            v = adj[u][it[u]]  # @xet
            it[u] += 1
            if color[v] == 0:
                par[v] = u
                color[v] = 1  # @vao
                st.append(v)
            elif color[v] == 1:
                cu = u  # @nguoc
                cv = v
    if not cu:
        print("NO")  # @khong-vong
        return
    # Đi ngược theo cha từ u về v, rồi đảo lại để được v -> ... -> u.
    cyc = []
    x = cu
    while x != cv:
        cyc.append(x)  # @truy-vet
        x = par[x]
    cyc.append(cv)
    cyc.reverse()
    print(f"YES\n{len(cyc)}")  # @in-vong
    print(" ".join(map(str, cyc)))


main()
