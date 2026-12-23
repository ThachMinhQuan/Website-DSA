# Đối chiếu DUOI bằng QHĐ trên mọi vị trí nguyên của camera (điểm gãy luôn nguyên nên chỉ cần xét số nguyên).
# f[x] = chi phí nhỏ nhất khi camera ở x; mỗi phút lấy min trên cửa sổ [x − d, x + d] rồi cộng |x − a|.
import sys

data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
a = list(map(int, data[2:2 + n]))
lo, hi = min(a), max(a)  # tối ưu luôn có camera nằm trong [min a, max a]
xs = range(lo, hi + 1)
f = {x: abs(x - a[0]) for x in xs}
for i in range(1, n):
    g = {}
    for x in xs:
        best = min(f[y] for y in range(max(lo, x - d), min(hi, x + d) + 1))
        g[x] = best + abs(x - a[i])
    f = g
print(min(f.values()))
