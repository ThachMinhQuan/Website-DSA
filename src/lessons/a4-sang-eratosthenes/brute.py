# Vét cạn cho SANG: thử chia từng số.
import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])


def is_prime(v):
    if v < 2:
        return False
    d = 2
    while d * d <= v:
        if v % d == 0:
            return False
        d += 1
    return True


pre = [0] * (n + 1)
for v in range(1, n + 1):
    pre[v] = pre[v - 1] + is_prime(v)
print("\n".join(str(pre[int(x)]) for x in data[2:2 + q]))
