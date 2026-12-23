# Đối chiếu cho MO: đếm bằng set cho từng truy vấn.
import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = data[2:2 + n]
out = []
for i in range(q):
    l, r = int(data[2 + n + 2 * i]), int(data[3 + n + 2 * i])
    out.append(len(set(a[l - 1:r])))
print("\n".join(map(str, out)))
