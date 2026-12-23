# Vét cạn cho TIMKIEM: duyệt cả dãy cho mỗi truy vấn.
import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    pos = n
    for i in range(n):
        if a[i] >= x:
            pos = i
            break
    cnt = sum(1 for v in a if v == x)
    out.append(f"{pos + 1} {cnt}")
print("\n".join(out))
