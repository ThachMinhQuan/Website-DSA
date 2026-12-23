# E24. Chia n việc thành đúng k ca liên tiếp; ca gồm việc l..r tốn (r - l + 1) * (a_l + ... + a_r).
# dp[t][i] = min_{j<i} dp[t-1][j] + cost(j+1, i). Điểm cắt tốt nhất opt(i) không giảm theo i,
# nên tính dp[t][mid] trước, rồi nửa trái chỉ thử j <= opt(mid), nửa phải chỉ thử j >= opt(mid).
# Mỗi tầng đệ quy thử tổng cộng O(n) điểm cắt: O(k * n log n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("CHIACA.INP"):
        sys.stdin = open("CHIACA.INP", "r")
        sys.stdout = open("CHIACA.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    P = [0] * (n + 1)
    for i in range(1, n + 1):
        P[i] = P[i - 1] + int(data[1 + i])
    prv = [0] * (n + 1)
    cur = [0] * (n + 1)

    # tính cur[l..r], biết điểm cắt tối ưu của chúng nằm trong [optl, optr]
    def compute(l, r, optl, optr):
        if l > r:
            return
        mid = (l + r) // 2  # @giua
        best = -1
        opt = optl
        Pm = P[mid]
        for j in range(optl, min(mid - 1, optr) + 1):
            val = prv[j] + (mid - j) * (Pm - P[j])  # @thu
            if best < 0 or val < best:
                best = val
                opt = j
        cur[mid] = best  # @ghi
        compute(l, mid - 1, optl, opt)
        compute(mid + 1, r, opt, optr)

    for i in range(1, n + 1):
        prv[i] = i * P[i]  # @mot-ca
    for t in range(2, k + 1):
        # ca thứ t: i chạy t..n, điểm cắt j chạy t-1..n-1 (mỗi ca trước có ít nhất 1 việc)
        compute(t, n, t - 1, n - 1)  # @tang
        prv, cur = cur, prv
    print(prv[n])  # @in-kq


main()
