# G17. Đi phát báo: đường đi Euler (qua mỗi con phố đúng một lần) bằng Hierholzer, không đệ quy.
# Có đường Euler khi các cạnh liên thông và số đỉnh bậc lẻ là 0 hoặc 2 (khi có 2 thì xuất phát ở một đỉnh lẻ).
# Đi tham lam theo cạnh chưa dùng; tới đỉnh hết cạnh thì lùi lại và ghi đỉnh đó vào đường (theo thứ tự ngược).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("PHATBAO.INP"):
        sys.stdin = open("PHATBAO.INP", "r")
        sys.stdout = open("PHATBAO.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [[] for _ in range(n + 1)]  # (đỉnh kề, chỉ số cạnh)
    for i in range(m):
        u, v = data[2 + 2 * i], data[3 + 2 * i]
        adj[u].append((v, i))
        adj[v].append((u, i))
    odd = 0
    start = 0
    for u in range(n, 0, -1):
        if len(adj[u]) % 2 == 1:
            odd += 1  # @bac
            start = u
    if odd > 2:
        print("NO")
        return
    if not start:
        for u in range(n, 0, -1):
            if adj[u]:
                start = u  # không có đỉnh lẻ: bắt đầu ở đỉnh nhỏ nhất có cạnh
    used = [False] * m
    ptr = [0] * (n + 1)
    st = [start]  # @goc
    path = []
    while st:
        u = st[-1]
        au = adj[u]
        p = ptr[u]
        while p < len(au) and used[au[p][1]]:
            p += 1
        ptr[u] = p
        if p == len(au):
            path.append(u)  # @lui
            st.pop()
        else:
            v, eid = au[p]
            used[eid] = True  # @di
            st.append(v)
    # Thiếu cạnh: có cạnh nằm ở thành phần khác, không đi tới được.
    if len(path) != m + 1:
        print("NO")  # @thieu
        return
    path.reverse()
    print("YES")  # @in
    print(" ".join(map(str, path)))


main()
