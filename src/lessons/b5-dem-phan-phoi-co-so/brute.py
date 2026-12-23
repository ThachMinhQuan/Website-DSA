# Đối chiếu cho COSO: sắp bằng hàm có sẵn.
import sys

data = sys.stdin.read().split()
n = int(data[0])
print(" ".join(map(str, sorted(int(v) for v in data[1:1 + n]))))
