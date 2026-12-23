# Vét cạn: từ điển vị trí → tổng, câu hỏi duyệt mọi vị trí đã có.
import sys

data = list(map(int, sys.stdin.read().split()))
q = data[0]
pts = {}
out = []
for j in range(q):
    t, a, b = data[1 + 3 * j:4 + 3 * j]
    if t == 1:
        pts[a] = pts.get(a, 0) + b
    else:
        out.append(sum(v for p, v in pts.items() if a <= p <= b))
print("\n".join(map(str, out)))
