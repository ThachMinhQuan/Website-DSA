# Vét cạn cho SANGDOAN: thử chia từng số trong đoạn.
import sys

L, R = map(int, sys.stdin.read().split())


def is_prime(v):
    if v < 2:
        return False
    d = 2
    while d * d <= v:
        if v % d == 0:
            return False
        d += 1
    return True


print(sum(1 for x in range(L, R + 1) if is_prime(x)))
