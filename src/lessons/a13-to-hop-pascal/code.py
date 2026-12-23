# A13. Chỉnh hợp A(n, k) và tổ hợp C(n, k) modulo 10^9 + 7
import os
import sys

MOD = 1_000_000_007


# Cách 1: tam giác Pascal C[i][j] = C[i-1][j-1] + C[i-1][j].
# O(N^2) thời gian và bộ nhớ: chỉ dùng khi N cỡ vài nghìn. Giữ lại để đối chiếu.
def pascal(N):
    C = []
    for i in range(N + 1):                                # @p-hang
        C.append([1] * (i + 1))                           # @p-bien
        for j in range(1, i):                             # @p-cot
            C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD  # @p-cong
    return C


# Cách 2: C(n, k) = n! / (k! (n-k)!). Phép chia modulo thay bằng nhân với nghịch đảo.
def prepare(N):
    fact = [1] * (N + 1)
    for i in range(1, N + 1):
        fact[i] = fact[i - 1] * i % MOD                   # @f-gt
    inv = [1] * (N + 1)
    inv[N] = pow(fact[N], MOD - 2, MOD)                   # @f-nd
    for i in range(N, 0, -1):
        inv[i - 1] = inv[i] * i % MOD                     # @f-lui
    return fact, inv


def main():
    # @file-io-begin
    if os.path.exists("TOHOP.INP"):
        sys.stdin = open("TOHOP.INP", "r")
        sys.stdout = open("TOHOP.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    ns = list(map(int, data[1:1 + 2 * q:2]))
    ks = list(map(int, data[2:2 + 2 * q:2]))
    fact, inv = prepare(max(ns))                          # @main
    out = []
    for n, k in zip(ns, ks):
        a = fact[n] * inv[n - k] % MOD                    # @f-a
        c = a * inv[k] % MOD                              # @f-c
        out.append(f"{a} {c}")
    sys.stdout.write("\n".join(out) + "\n")


main()
