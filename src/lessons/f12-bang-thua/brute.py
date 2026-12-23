# Vét cạn: mỗi câu hỏi duyệt cả đoạn.
import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = list(map(int, data[2:2 + n]))
out = []
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    out.append(str(min(a[l - 1:r])))
print("\n".join(out))
