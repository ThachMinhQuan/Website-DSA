# Vét cạn: thử mọi cách chia 2^n. Nếu chia được thì in cách chia mà đỉnh nhỏ nhất mỗi thành phần ở đội 1
# (cách đó là duy nhất); nếu không thì chỉ in NO (check.py tự kiểm chu trình lẻ của lời giải).
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
edges = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
par = list(range(n + 1))


def find(x):
    while par[x] != x:
        x = par[x]
    return x


for u, v in edges:
    par[find(u)] = find(v)
first = {}
for v in range(1, n + 1):
    first.setdefault(find(v), v)
for mask in range(1 << n):
    col = [0] + [1 + (mask >> (v - 1) & 1) for v in range(1, n + 1)]
    if any(col[first[find(v)]] != 1 for v in range(1, n + 1)):
        continue
    if all(col[u] != col[v] for u, v in edges):
        print("YES")
        print(*col[1:])
        break
else:
    print("NO")
