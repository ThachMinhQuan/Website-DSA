# Vét cạn: DSU trên các ô đất, gộp theo từng cặp ô kề.
import sys

data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
g = data[2:2 + r]
par = list(range(r * c))


def find(x):
    while par[x] != x:
        x = par[x]
    return x


def solve(dirs):
    for i in range(r * c):
        par[i] = i
    for i in range(r):
        for j in range(c):
            if g[i][j] != "#":
                continue
            for di, dj in dirs:
                a, b = i + di, j + dj
                if 0 <= a < r and 0 <= b < c and g[a][b] == "#":
                    x, y = find(i * c + j), find(a * c + b)
                    if x != y:
                        par[x] = y
    size = {}
    for i in range(r):
        for j in range(c):
            if g[i][j] == "#":
                k = find(i * c + j)
                size[k] = size.get(k, 0) + 1
    return len(size), max(size.values(), default=0)


d4 = [(0, 1), (1, 0), (0, -1), (-1, 0)]
d8 = d4 + [(1, 1), (1, -1), (-1, 1), (-1, -1)]
print(*solve(d4))
print(*solve(d8))
