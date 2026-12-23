# H12. Chọn ca: 2-SAT. Biến i đúng = đội i họp sáng. Yêu cầu "a b" nghĩa là (a hoặc b), số âm là phủ định.
# Mỗi mệnh đề a ∨ b cho hai phép kéo theo ¬a → b và ¬b → a. Tìm thành phần liên thông mạnh (Tarjan, G10):
# nếu x và ¬x cùng thành phần thì vô nghiệm. Ngược lại Tarjan đánh số thành phần theo thứ tự tô pô ngược,
# nên chọn x đúng khi comp[x] < comp[¬x] (x nằm "sau" ¬x trong thứ tự tô pô).
import os
import sys


def lit(a):
    return 2 * (a - 1) if a > 0 else 2 * (-a - 1) + 1  # đỉnh của literal; phủ định là ^1


def main():
    # @file-io-begin
    if os.path.exists("CHONCA.INP"):
        sys.stdin = open("CHONCA.INP", "r")
        sys.stdout = open("CHONCA.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    N = 2 * n
    adj = [[] for _ in range(N)]
    for i in range(m):
        a, b = lit(data[2 + 2 * i]), lit(data[3 + 2 * i])
        adj[a ^ 1].append(b)  # @canh
        adj[b ^ 1].append(a)
    num = [0] * N
    low = [0] * N
    it = [0] * N
    comp = [0] * N
    on_stk = [False] * N
    stk = []
    timer = 0
    cnt = 0
    for s in range(N):
        if num[s]:
            continue
        timer += 1
        num[s] = low[s] = timer  # @goc
        st = [s]
        stk.append(s)
        on_stk[s] = True
        while st:
            u = st[-1]
            au = adj[u]
            if it[u] < len(au):
                v = au[it[u]]
                it[u] += 1
                if not num[v]:
                    timer += 1
                    num[v] = low[v] = timer  # @cay
                    st.append(v)
                    stk.append(v)
                    on_stk[v] = True
                elif on_stk[v] and num[v] < low[u]:
                    low[u] = num[v]  # @nguoc
                continue
            st.pop()
            if st and low[u] < low[st[-1]]:
                low[st[-1]] = low[u]  # @cap-nhat
            if low[u] == num[u]:
                cnt += 1
                while True:
                    x = stk.pop()
                    on_stk[x] = False
                    comp[x] = cnt  # @tach
                    if x == u:
                        break
    ans = []
    for i in range(n):
        if comp[2 * i] == comp[2 * i + 1]:  # @mau-thuan
            print("NO")
            return
        ans.append("1" if comp[2 * i] < comp[2 * i + 1] else "0")  # @gan
    print("YES")  # @in
    print(" ".join(ans))


main()
