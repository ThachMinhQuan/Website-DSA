# A6. Phân tích thừa số nguyên tố bằng sàng ước nhỏ nhất (smallest prime factor, spf)
import os
import sys


def build_spf(N):
    spf = [0] * (N + 1)                          # spf[v] = ước nguyên tố nhỏ nhất của v
    for i in range(2, N + 1):                    # @vong-i
        if spf[i] == 0:                          # @la-nt
            spf[i] = i                           # @gan-nt
            for j in range(i * i, N + 1, i):     # @vong-j
                if spf[j] == 0: spf[j] = i       # @gan
    return spf


# Phân tích x thành các cặp (p, số mũ), p tăng dần.
def factorize(x, spf):
    res = []
    while x > 1:                                 # @pt-vong
        p = spf[x]                               # @pt-tra
        e = 0
        while x % p == 0: x //= p; e += 1        # @pt-chia
        res.append((p, e))                       # @pt-ghi
    return res


def main():
    # @file-io-begin
    if os.path.exists("PHANTICH.INP"):
        sys.stdin = open("PHANTICH.INP", "r")
        sys.stdout = open("PHANTICH.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    xs = [int(v) for v in data[1:1 + q]]
    spf = build_spf(max(xs))                     # @main-sang
    out = []
    for x in xs:
        f = factorize(x, spf)                    # @main-pt
        out.append(" * ".join(f"{p}^{e}" if e > 1 else str(p) for p, e in f))
    sys.stdout.write("\n".join(out) + "\n")


main()
