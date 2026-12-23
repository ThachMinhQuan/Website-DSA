# Vét cạn cho DOANSUM: cộng trực tiếp trên mảng.
import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [0] + [int(x) for x in data[2:2 + n]]
out = []
p = 2 + n
for _ in range(q):
    t, x, y = data[p], int(data[p + 1]), int(data[p + 2])
    if t == "1":
        a[x] = y
    else:
        out.append(sum(a[x:y + 1]))
    p += 3
sys.stdout.write("\n".join(map(str, out)) + ("\n" if out else ""))
