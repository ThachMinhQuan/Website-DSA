# Đối chiếu cho NENTOADO: số phủ lớn nhất đạt tại một đầu trái nào đó (đếm thẳng O(n²));
# số điểm được phủ = độ dài hợp các đoạn, tính bằng cách gộp đoạn đã sắp xếp.
import sys

data = sys.stdin.read().split()
n = int(data[0])
seg = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
best = max(sum(1 for l, r in seg if l <= p <= r) for p, _ in seg)
covered = 0
cl, cr = None, None
for l, r in sorted(seg):
    if cl is None or l > cr + 1:
        if cl is not None:
            covered += cr - cl + 1
        cl, cr = l, r
    else:
        cr = max(cr, r)
covered += cr - cl + 1
print(best)
print(covered)
