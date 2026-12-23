# Đối chiếu cho CATGO: thử mọi L từ lớn xuống nhỏ (chỉ dùng với dữ liệu nhỏ).
import sys

data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
ans = 0
for L in range(max(a), 0, -1):
    if sum(x // L for x in a) >= m:
        ans = L
        break
print(ans)
