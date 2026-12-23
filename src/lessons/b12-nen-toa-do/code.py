# B12. Nén tọa độ: đoạn [l, r] trên trục tới 10^9 → chỉ số 0..k-1, rồi dùng mảng hiệu trên chỉ số
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("NENTOADO.INP"):
        sys.stdin = open("NENTOADO.INP", "r")
        sys.stdout = open("NENTOADO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    L = list(map(int, data[1:2 * n + 1:2]))
    R = list(map(int, data[2:2 * n + 2:2]))
    vals = L + [r + 1 for r in R]  # @gom
    vals.sort()  # @sap-xep
    vals = list(dict.fromkeys(vals))  # @khu-trung
    k = len(vals)
    # tra chỉ số bằng dict: O(1) mỗi lần, nhanh hơn bisect_left trong Python
    pos = {v: i for i, v in enumerate(vals)}
    D = [0] * (k + 1)
    for i in range(n):
        x = pos[L[i]]  # @tra-chi-so
        y = pos[R[i] + 1]
        D[x] += 1  # @danh-dau
        D[y] -= 1
    # trên nửa khoảng [vals[t], vals[t + 1]) số đoạn phủ không đổi, bằng cur
    cur = best = covered = 0
    for t in range(k - 1):
        cur += D[t]  # @cong-don
        if cur > best:
            best = cur
        if cur > 0:
            covered += vals[t + 1] - vals[t]
    print(best)  # @in-kq
    print(covered)


main()
