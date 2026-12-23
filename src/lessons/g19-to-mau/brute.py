# Vét cạn PHATSONG: với k = 1, 2, ... duyệt mọi cách tô k^n theo thứ tự từ điển, gặp cách hợp lệ đầu tiên thì in.
import itertools
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
edges = [(data[2 + 2 * i] - 1, data[3 + 2 * i] - 1) for i in range(m)]
for k in range(1, n + 1):
    for col in itertools.product(range(1, k + 1), repeat=n):
        if all(col[u] != col[v] for u, v in edges):
            print(k)
            print(" ".join(map(str, col)))
            sys.exit()
