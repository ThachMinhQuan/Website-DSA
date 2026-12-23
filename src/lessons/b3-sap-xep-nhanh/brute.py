# Đối chiếu cho SAPNHANH: sắp bằng hàm có sẵn, phần tử thứ k là phần tử ở vị trí k - 1 sau khi sắp.
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = sorted(int(v) for v in data[2:2 + n])
print(" ".join(map(str, a)))
print(a[k - 1])
