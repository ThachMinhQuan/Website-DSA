# G2. Nhật ký thám hiểm: DFS trên đồ thị có hướng, thời điểm vào/ra và phân loại cạnh.
# Dùng ngăn xếp tự quản lý thay cho đệ quy (đường đi dài 2·10^5 đỉnh vượt giới hạn đệ quy của Python).
# it[u] nhớ đã xét tới cạnh thứ mấy của u, để khi quay lại u thì đi tiếp cạnh kế.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("THAMHIEM.INP"):
        sys.stdin = open("THAMHIEM.INP", "r")
        sys.stdout = open("THAMHIEM.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        adj[data[2 + 2 * i]].append(data[3 + 2 * i])
    for a in adj:
        a.sort()
    tin = [0] * (n + 1)
    tout = [0] * (n + 1)
    it = [0] * (n + 1)
    timer = 0
    tree = back = fwd = cross = 0
    for s in range(1, n + 1):
        if tin[s]:
            continue
        timer += 1
        tin[s] = timer  # @goc
        st = [s]
        while st:
            u = st[-1]
            if it[u] == len(adj[u]):
                timer += 1
                tout[u] = timer  # @ra
                st.pop()
                continue
            v = adj[u][it[u]]
            it[u] += 1
            if not tin[v]:
                tree += 1
                timer += 1
                tin[v] = timer  # @cay
                st.append(v)
            elif not tout[v]:
                back += 1  # @nguoc
            elif tin[v] > tin[u]:
                fwd += 1  # @xuoi
            else:
                cross += 1  # @cheo
    out = [f"{tin[u]} {tout[u]}" for u in range(1, n + 1)]
    out.append(f"{tree} {back} {fwd} {cross}")  # @in
    print("\n".join(out))


main()
