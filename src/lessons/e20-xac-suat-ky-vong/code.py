# E20. Tung một xúc xắc k mặt (1..k, đồng khả năng) cộng dồn tới khi tổng >= n. Kỳ vọng số lần tung?
# E[s] = số lần tung trung bình còn phải tung khi tổng đang là s. E[s] = 0 khi s >= n,
# E[s] = 1 + (E[s+1] + ... + E[s+k]) / k. Đáp án E[0] là phân số P/Q, in P * Q^(-1) mod 1e9 + 7.
import os
import sys

MOD = 1000000007


def main():
    # @file-io-begin
    if os.path.exists("KYVONG.INP"):
        sys.stdin = open("KYVONG.INP", "r")
        sys.stdout = open("KYVONG.OUT", "w")
    # @file-io-end
    n, k = map(int, sys.stdin.read().split()[:2])
    invk = pow(k, MOD - 2, MOD)  # @nghich-dao
    E = [0] * (n + k + 2)  # E[s] = 0 với mọi s >= n
    win = 0  # win = E[s+1] + ... + E[s+k]
    for s in range(n - 1, -1, -1):
        win = (win + E[s + 1] - E[s + k + 1]) % MOD  # @cua-so
        E[s] = (1 + invk * win) % MOD  # @ky-vong
    print(E[0])  # @in-kq


main()
