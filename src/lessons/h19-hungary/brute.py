# Vét cạn PHANCONG: thử mọi hoán vị (n nhỏ), lấy tổng nhỏ nhất; check.py kiểm tra tính hợp lệ của cách giao.
import sys
from itertools import permutations

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = [data[1 + i * n: 1 + (i + 1) * n] for i in range(n)]
best = None
for perm in permutations(range(n)):
    s = sum(a[i][perm[i]] for i in range(n))
    if best is None or s < best[0]:
        best = (s, perm)
print(best[0])
print(" ".join(str(j + 1) for j in best[1]))
