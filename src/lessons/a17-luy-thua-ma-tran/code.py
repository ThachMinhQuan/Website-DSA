# A17. Dãy truy hồi tuyến tính bậc k bằng lũy thừa ma trận:
# a[n] = c1*a[n-1] + c2*a[n-2] + ... + ck*a[n-k] (mod 10^9 + 7), n tới 10^18
import os
import sys

MOD = 1_000_000_007


def mul(A, B):
    # C = A * B: ô (i, j) là hàng i của A nhân với cột j của B
    k = len(A)
    cols = list(zip(*B))  # các cột của B
    C = [[0] * k for _ in range(k)]
    for i in range(k):
        row = A[i]
        for j in range(k):
            C[i][j] = sum(x * y for x, y in zip(row, cols[j])) % MOD  # @nhan-o
    return C


def power(base, e):
    # Lũy thừa nhanh (bài A9), thay phép nhân số bằng phép nhân ma trận
    k = len(base)
    res = [[int(i == j) for j in range(k)] for i in range(k)]  # @don-vi
    while e > 0:                                 # @vong
        if e & 1:
            res = mul(res, base)                 # @nhan-res
        base = mul(base, base)                   # @binh-phuong
        e >>= 1
    return res


def main():
    # @file-io-begin
    if os.path.exists("MATRAN.INP"):
        sys.stdin = open("MATRAN.INP", "r")
        sys.stdout = open("MATRAN.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    k = int(data[0])
    c = list(map(int, data[1:1 + k]))
    a = list(map(int, data[1 + k:1 + 2 * k]))
    # Ma trận chuyển T: (a[m], a[m-1], ..., a[m-k+1]) = T * (a[m-1], ..., a[m-k])
    T = [[0] * k for _ in range(k)]
    T[0] = c[:]
    for i in range(1, k):
        T[i][i - 1] = 1                          # @dung-ma-tran
    q = int(data[1 + 2 * k])
    out = []
    for n in map(int, data[2 + 2 * k:2 + 2 * k + q]):
        if n < k:
            out.append(a[n])
            continue
        P = power(T, n - k + 1)
        # a[n] = hàng 0 của P nhân với (a[k-1], ..., a[0])
        out.append(sum(P[0][j] * a[k - 1 - j] for j in range(k)) % MOD)  # @tra-loi
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
