# E1. Leo cầu thang: đếm số cách lên bậc n, mỗi bước leo a_1..a_k bậc. Lập bảng từ dưới lên.
import os
import sys

MOD = 1_000_000_007


def main():
    # @file-io-begin
    if os.path.exists("CAUTHANG.INP"):
        sys.stdin = open("CAUTHANG.INP", "r")
        sys.stdout = open("CAUTHANG.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2 : 2 + k]]

    # f[i] = số cách lên đúng bậc i
    f = [0] * (n + 1)
    f[0] = 1  # @co-so
    for i in range(1, n + 1):
        f[i] = sum(f[i - s] for s in a if s <= i) % MOD  # @cong
    print(f[n])  # @in-kq


main()
