# G18. Hành trình tham quan: đường đi Hamilton nhỏ nhất theo thứ tự từ điển, bằng quay lui có nhớ.
# Quay lui thử đỉnh xuất phát và láng giềng theo thứ tự tăng: lời giải tìm thấy đầu tiên là nhỏ nhất.
# Nhớ các trạng thái (tập đã thăm, đỉnh hiện tại) đã thất bại để không thử lại: tối đa 2^n · n trạng thái.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("THAMQUAN.INP"):
        sys.stdin = open("THAMQUAN.INP", "r")
        sys.stdout = open("THAMQUAN.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    nb = [[] for _ in range(n)]  # láng giềng, đã sắp tăng (đánh số từ 0)
    for i in range(m):
        u, v = data[2 + 2 * i] - 1, data[3 + 2 * i] - 1
        nb[u].append(v)
        nb[v].append(u)
    for a in nb:
        a.sort()
    full = (1 << n) - 1
    dead = [bytearray(n) for _ in range(1 << n)]  # dead[mask][v] = 1: từ trạng thái này không đi hết được
    path = []

    def dfs(v, mask):
        path.append(v)  # @vao
        if mask == full:
            return True  # @du
        for w in nb[v]:
            if mask >> w & 1:
                continue
            if dead[mask | 1 << w][w]:
                continue  # @nho
            if dfs(w, mask | 1 << w):
                return True
        dead[mask][v] = 1  # @that-bai
        path.pop()  # @lui
        return False

    for s in range(n):
        if dfs(s, 1 << s):  # @goc
            print("YES")  # @in
            print(" ".join(str(x + 1) for x in path))
            return
    print("NO")  # @khong


main()
