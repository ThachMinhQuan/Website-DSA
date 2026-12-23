# H9. Cổng trời: mỗi hòn đảo i có đúng một cổng dịch chuyển tới đảo f(i). Xuất phát từ mỗi đảo và đi mãi,
# đếm số đảo khác nhau được ghé (kể cả đảo xuất phát).
# Đồ thị hàm: mỗi đỉnh một cạnh ra, nên đi mãi sẽ rơi vào một chu trình. Đáp án = độ dài đuôi + độ dài chu trình.
# Đi từ đỉnh chưa xử lý, ghi đường đi; gặp lại đỉnh trên đường đang đi là thấy chu trình (đáp án = độ dài chu trình);
# gặp đỉnh đã có đáp án thì dừng. Lùi ngược đường đi: ans[x] = ans[f(x)] + 1. Mỗi đỉnh xử lý một lần: O(n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("CONGTROI.INP"):
        sys.stdin = open("CONGTROI.INP", "r")
        sys.stdout = open("CONGTROI.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    f = [0] + data[1:n + 1]
    ans = [0] * (n + 1)
    state = [0] * (n + 1)  # 0 chưa đi, 1 đang trên đường, 2 xong
    idx = [0] * (n + 1)  # vị trí trên đường đang đi
    for s in range(1, n + 1):
        if state[s]:
            continue
        path = []
        x = s
        while state[x] == 0:
            state[x] = 1
            idx[x] = len(path)
            path.append(x)  # @di
            x = f[x]
        stop = len(path)
        if state[x] == 1:  # @vong
            length = len(path) - idx[x]
            for i in range(idx[x], len(path)):
                ans[path[i]] = length  # @gan-vong
                state[path[i]] = 2
            stop = idx[x]
        for i in range(stop - 1, -1, -1):
            ans[path[i]] = ans[f[path[i]]] + 1  # @lui
            state[path[i]] = 2
    print(" ".join(map(str, ans[1:])))  # @in


main()
