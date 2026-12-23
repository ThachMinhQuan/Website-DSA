# Đối chiếu QUAYHANG bằng QHĐ thẳng theo số quầy: best[k] = lợi lớn nhất khi mở đúng k quầy
# trong tiền tố, tách theo vị trí cuối mở hay không. O(n·K), chỉ dùng cho bộ nhỏ.
import sys

data = sys.stdin.read().split()
n, K = int(data[0]), int(data[1])
a = list(map(int, data[2:2 + n]))
NEG = float("-inf")
f0 = [0] + [NEG] * K  # vị trí cuối không mở
f1 = [NEG] * (K + 1)  # vị trí cuối có mở
for x in a:
    n0 = [max(f0[k], f1[k]) for k in range(K + 1)]
    n1 = [NEG] + [f0[k - 1] + x for k in range(1, K + 1)]
    f0, f1 = n0, n1
print(max(max(f0), max(f1)))
