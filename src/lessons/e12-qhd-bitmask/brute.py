# Vét cạn: thử mọi hoán vị các thành phố 2..n.
import sys
from itertools import permutations

data = sys.stdin.read().split()
n = int(data[0])
c = [[int(data[1 + i * n + j]) for j in range(n)] for i in range(n)]
best, tour = None, None
for p in permutations(range(1, n)):
    order = (0,) + p + (0,)
    cost = sum(c[order[k]][order[k + 1]] for k in range(n))
    if best is None or cost < best:
        best, tour = cost, order
print(best)
print(" ".join(str(v + 1) for v in tour))
