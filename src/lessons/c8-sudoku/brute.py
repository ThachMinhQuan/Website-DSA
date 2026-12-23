# Vét cạn: điền ô trống đầu tiên theo thứ tự hàng, thử 1..n, kiểm tra bằng cách quét hàng/cột/khối.
import sys

sys.setrecursionlimit(10000)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    b = 2 if n == 4 else 3
    g = [[int(data[1 + r * n + c]) for c in range(n)] for r in range(n)]

    def can(r, c, v):
        for i in range(n):
            if (i != c and g[r][i] == v) or (i != r and g[i][c] == v):
                return False
        r0, c0 = r - r % b, c - c % b
        for i in range(r0, r0 + b):
            for j in range(c0, c0 + b):
                if (i, j) != (r, c) and g[i][j] == v:
                    return False
        return True

    for r in range(n):
        for c in range(n):
            if g[r][c] and not can(r, c, g[r][c]):
                print(-1)
                return
    empties = [(r, c) for r in range(n) for c in range(n) if g[r][c] == 0]

    def go(i):
        if i == len(empties):
            return True
        r, c = empties[i]
        for v in range(1, n + 1):
            if can(r, c, v):
                g[r][c] = v
                if go(i + 1):
                    return True
                g[r][c] = 0
        return False

    if go(0):
        print("\n".join(" ".join(map(str, row)) for row in g))
    else:
        print(-1)


main()
