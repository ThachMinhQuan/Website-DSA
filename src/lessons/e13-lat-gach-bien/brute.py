# Vét cạn: luôn lát ô trống đầu tiên (theo hàng) bằng gạch ngang hoặc dọc.
import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
g = [list(row) for row in data[2 : 2 + m]]


def go():
    for i in range(m):
        for j in range(n):
            if g[i][j] == ".":
                total = 0
                if j + 1 < n and g[i][j + 1] == ".":
                    g[i][j] = g[i][j + 1] = "x"
                    total += go()
                    g[i][j] = g[i][j + 1] = "."
                if i + 1 < m and g[i + 1][j] == ".":
                    g[i][j] = g[i + 1][j] = "x"
                    total += go()
                    g[i][j] = g[i + 1][j] = "."
                return total
    return 1


print(go() % 1000000007)
