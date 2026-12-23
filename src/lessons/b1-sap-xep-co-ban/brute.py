# Đối chiếu cho SAPXEP: sắp bằng sorted; số lần đổi chỗ của nổi bọt bằng số nghịch thế (đếm mọi cặp
# i < j có a[i] > a[j]); số lần đổi chỗ của sắp xếp chọn đếm bằng cách tìm vị trí nhỏ nhất qua index/min.
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
inv = sum(1 for i in range(n) for j in range(i + 1, n) if a[i] > a[j])
b = a[:]
sel = 0
for i in range(n - 1):
    j = b.index(min(b[i:]), i)
    if j != i:
        b[i], b[j] = b[j], b[i]
        sel += 1
print(" ".join(map(str, sorted(a))))
print(inv, sel)
