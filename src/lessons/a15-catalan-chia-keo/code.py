# A15. Số Catalan và bài chia kẹo, modulo 10^9 + 7
import os
import sys

MOD = 1_000_000_007


def prepare(N):  # giai thừa và nghịch đảo giai thừa (bài A13)
    fact = [1] * (N + 1)
    for i in range(1, N + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * (N + 1)
    inv[N] = pow(fact[N], MOD - 2, MOD)
    for i in range(N, 0, -1):
        inv[i - 1] = inv[i] * i % MOD
    return fact, inv


# Cách 1 (đối chiếu): quy hoạch động O(N^2).
# Dãy ngoặc đúng gồm m cặp có dạng ( A ) B, A có i cặp, B có m - 1 - i cặp.
def catalan_dp(N):
    cat = [0] * (N + 1)
    cat[0] = 1                                             # @c-goc
    for m in range(1, N + 1):                              # @c-vong-m
        for i in range(m):                                 # @c-vong-i
            cat[m] = (cat[m] + cat[i] * cat[m - 1 - i]) % MOD  # @c-cong
    return cat


# f[j][s]: số cách chia s viên kẹo cho j em (mỗi em được 0 viên trở lên).
# Em thứ j nhận 0 viên: f[j-1][s]; nhận ít nhất 1 viên: bớt một viên của em j, còn f[j][s-1].
def keo_dp(n, k):
    f = [[0] * (n + 1) for _ in range(k + 1)]
    for s in range(n + 1):
        f[1][s] = 1                                        # @k-mot-em
    for j in range(2, k + 1):                              # @k-vong-j
        f[j][0] = 1                                        # @k-khong-keo
        for s in range(1, n + 1):
            f[j][s] = (f[j - 1][s] + f[j][s - 1]) % MOD    # @k-cong
    return f[k][n]


def main():
    # @file-io-begin
    if os.path.exists("CATALAN.INP"):
        sys.stdin = open("CATALAN.INP", "r")
        sys.stdout = open("CATALAN.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    qs = []
    pos = 1
    N = 1
    for _ in range(q):
        if data[pos] == b"keo":
            n, k = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            qs.append((n, k))
            N = max(N, n + k - 1)
        else:
            n = int(data[pos + 1])
            pos += 2
            qs.append((n, -1))
            N = max(N, 2 * n + 1)
    fact, inv = prepare(N)                                 # @main
    out = []
    for n, k in qs:
        if k < 0:
            # 1/(n+1) = n! / (n+1)! nên nghịch đảo của n + 1 là fact[n] * inv[n+1]
            c = fact[2 * n] * inv[n] % MOD * inv[n] % MOD
            out.append(c * (fact[n] * inv[n + 1] % MOD) % MOD)   # @catalan
        else:
            out.append(fact[n + k - 1] * inv[k - 1] % MOD * inv[n] % MOD)  # @keo
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
