# Vét cạn cho CRT: thử x = r_j, r_j + m_j, ... với m_j lớn nhất, đến khi vượt BCNN các modulo.
import sys
from math import gcd

data = sys.stdin.read().split()
T = int(data[0])
pos = 1
out = []
for _ in range(T):
    k = int(data[pos])
    pos += 1
    eqs = []
    for i in range(k):
        eqs.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    L = 1
    for _, m in eqs:
        L = L // gcd(L, m) * m
    rj, mj = max(eqs, key=lambda e: e[1])
    ans = -1
    x = rj
    while x < L:
        if all(x % m == r for r, m in eqs):
            ans = x
            break
        x += mj
    out.append(str(ans))
print("\n".join(out))
