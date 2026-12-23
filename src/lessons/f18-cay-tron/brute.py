# Vét cạn: duyệt đoạn cho mỗi câu hỏi.
import sys

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
a = data[2:2 + n]
out = []
p = 2 + n
for _ in range(q):
    l, r, k = data[p:p + 3]
    p += 3
    out.append(str(sum(1 for x in a[l - 1:r] if x <= k)))
print("\n".join(out))
