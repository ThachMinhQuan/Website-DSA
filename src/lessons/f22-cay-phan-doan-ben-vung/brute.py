# Vét cạn: chép nguyên mảng cho mỗi phiên bản.
import sys

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
vers = [data[2:2 + n]]
out = []
p = 2 + n
for _ in range(q):
    t, v, x, y = data[p:p + 4]
    p += 4
    if t == 1:
        b = vers[v][:]
        b[x - 1] = y
        vers.append(b)
    else:
        out.append(sum(vers[v][x - 1:y]))
print("\n".join(map(str, out)))
