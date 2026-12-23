# Vét cạn: cộng trực tiếp, tổng đoạn bằng sum.
import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [0] + list(map(int, data[2:2 + n]))
out = []
pos = 2 + n
for _ in range(q):
    t, u, v = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    if t == 1:
        a[u] += v
    else:
        out.append(str(sum(a[u:v + 1])))
print("\n".join(out))
