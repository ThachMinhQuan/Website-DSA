# Vét cạn: thử mọi hoán vị của các thành phố 2..n.
import itertools
import sys

data = sys.stdin.read().split()
n = int(data[0])
c = [[int(data[1 + i * n + j]) for j in range(n)] for i in range(n)]
best = None
for p in itertools.permutations(range(1, n)):
    route = (0,) + p + (0,)
    cost = sum(c[route[i]][route[i + 1]] for i in range(n))
    if best is None or cost < best:
        best = cost
print(best)
