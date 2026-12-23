# Vét cạn: luôn có phương án tối ưu chỉ cắt nhiều nhất một món.
# Thử mọi tập món lấy trọn, cộng thêm phần cắt tốt nhất của một món còn lại.
import sys
from fractions import Fraction

data = sys.stdin.read().split()
n, cap = int(data[0]), int(data[1])
items = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
best = Fraction(0)
for mask in range(1 << n):
    wsum = sum(items[i][1] for i in range(n) if mask >> i & 1)
    if wsum > cap:
        continue
    val = Fraction(sum(items[i][0] for i in range(n) if mask >> i & 1))
    left = cap - wsum
    extra = Fraction(0)
    for i in range(n):
        if not mask >> i & 1:
            v, w = items[i]
            extra = max(extra, Fraction(v) * min(Fraction(1), Fraction(left, w)))
    best = max(best, val + extra)
print(best.numerator if best.denominator == 1 else f"{best.numerator}/{best.denominator}")
