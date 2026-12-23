# H5. Sắc màu: đếm số màu khác nhau trong cây con của từng đỉnh, bằng gộp nhỏ vào lớn.
# Mỗi đỉnh giữ tập màu của cây con mình. Xử lý con trước cha (thứ tự BFS ngược): đếm xong thì đổ tập vào tập của cha,
# luôn đổ tập NHỎ hơn vào tập LỚN hơn (đổi chỗ nếu cần). Mỗi màu bị chuyển thì tập chứa nó ít nhất gấp đôi,
# nên một màu chỉ bị chuyển tối đa log n lần: O(n log n) lần chèn vào tập băm.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("SACMAU.INP"):
        sys.stdin = open("SACMAU.INP", "r")
        sys.stdout = open("SACMAU.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    S = [None] + [{c} for c in data[1:n + 1]]  # @tao
    adj = [[] for _ in range(n + 1)]
    pos = n + 1
    for _ in range(n - 1):
        u, v = data[pos], data[pos + 1]
        pos += 2
        adj[u].append(v)
        adj[v].append(u)
    order = [1]
    par = [0] * (n + 1)
    for u in order:
        for v in adj[u]:
            if v != par[u]:
                par[v] = u
                order.append(v)
    ans = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        v = order[i]
        ans[v] = len(S[v])  # @dem
        if v == 1:
            break
        p = par[v]
        if len(S[v]) > len(S[p]):
            S[v], S[p] = S[p], S[v]  # @doi
        S[p].update(S[v])  # @do
        S[v] = None
    print(" ".join(map(str, ans[1:])))  # @in


main()
