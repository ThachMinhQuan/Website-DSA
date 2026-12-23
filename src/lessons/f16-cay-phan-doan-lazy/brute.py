# Vét cạn: cộng từng phần tử, tổng bằng sum.
import sys

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
a = [0] + data[2:2 + n]
out = []
p = 2 + n
for _ in range(q):
    if data[p] == 1:
        l, r, x = data[p + 1:p + 4]
        for i in range(l, r + 1):
            a[i] += x
        p += 4
    else:
        l, r = data[p + 1:p + 3]
        out.append(str(sum(a[l:r + 1])))
        p += 3
print("\n".join(out))
