# Vét cạn: thử mọi đường đi (mọi cách xếp m-1 chữ D và n-1 chữ R), lấy tổng lớn nhất.
import sys
from itertools import combinations

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
a = [[int(data[2 + i * n + j]) for j in range(n)] for i in range(m)]
L = m + n - 2
best, best_path = None, ""
for downs in combinations(range(L), m - 1):
    ds = set(downs)
    i = j = 0
    s = a[0][0]
    path = []
    for k in range(L):
        if k in ds:
            i += 1
            path.append("D")
        else:
            j += 1
            path.append("R")
        s += a[i][j]
    if best is None or s > best:
        best, best_path = s, "".join(path)
print(best)
print(best_path)
