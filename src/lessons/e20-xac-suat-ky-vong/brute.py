# Vét cạn bằng phân số chính xác: tính trực tiếp E[s] = 1 + (1/k) * tổng E[s+d], rồi đổi P/Q sang modulo.
import sys
from fractions import Fraction
from functools import lru_cache

n, k = map(int, sys.stdin.read().split()[:2])
MOD = 1000000007


@lru_cache(maxsize=None)
def E(s):
    if s >= n:
        return Fraction(0)
    return 1 + sum(E(s + d) for d in range(1, k + 1)) / k


v = E(0)
print(v.numerator % MOD * pow(v.denominator % MOD, MOD - 2, MOD) % MOD)
