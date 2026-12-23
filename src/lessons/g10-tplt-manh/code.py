# G10. Loan tin: thành phần liên thông mạnh bằng Tarjan (không đệ quy), rồi đếm thành phần nguồn của đồ thị co.
# num/low như cây DFS; đỉnh vào thêm ngăn xếp stk và ở đó tới khi cả thành phần của nó được tách ra.
# u là "gốc" của một thành phần khi low[u] == num[u]: lấy khỏi stk mọi đỉnh tới u.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("LOANTIN.INP"):
        sys.stdin = open("LOANTIN.INP", "r")
        sys.stdout = open("LOANTIN.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    adj = [[] for _ in range(n + 1)]
    eu = data[2:2 + 2 * m:2]
    ev = data[3:3 + 2 * m:2]
    for i in range(m):
        adj[eu[i]].append(ev[i])
    num = [0] * (n + 1)
    low = [0] * (n + 1)
    it = [0] * (n + 1)
    comp = [0] * (n + 1)
    on_stk = [False] * (n + 1)
    stk = []
    timer = cnt = 0
    for s in range(1, n + 1):
        if num[s]:
            continue
        timer += 1
        num[s] = low[s] = timer  # @goc
        st = [s]
        stk.append(s)
        on_stk[s] = True
        while st:
            u = st[-1]
            if it[u] < len(adj[u]):
                v = adj[u][it[u]]  # @xet
                it[u] += 1
                if not num[v]:
                    timer += 1
                    num[v] = low[v] = timer  # @cay
                    st.append(v)
                    stk.append(v)
                    on_stk[v] = True
                elif on_stk[v]:
                    low[u] = min(low[u], num[v])  # @nguoc
                continue
            st.pop()
            if st:
                low[st[-1]] = min(low[st[-1]], low[u])  # @cap-nhat
            if low[u] == num[u]:
                cnt += 1  # @goc-tp
                while True:
                    x = stk.pop()
                    on_stk[x] = False
                    comp[x] = cnt  # @tach
                    if x == u:
                        break
    # Đánh số lại: thành phần chứa đỉnh nhỏ hơn được số nhỏ hơn.
    label = [0] * (cnt + 1)
    has_in = [False] * (cnt + 1)
    k = 0
    for v in range(1, n + 1):
        if not label[comp[v]]:
            k += 1
            label[comp[v]] = k
    for i in range(m):
        if comp[eu[i]] != comp[ev[i]]:
            has_in[label[comp[ev[i]]]] = True  # @co
    sources = sum(1 for c in range(1, k + 1) if not has_in[c])
    print(k)  # @in
    print(" ".join(str(label[comp[v]]) for v in range(1, n + 1)))
    print(sources)


main()
