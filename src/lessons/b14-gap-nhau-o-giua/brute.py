# Đối chiếu cho CHIADOI: duyệt cả 2^n tập con bằng bitmask.
import sys

data = sys.stdin.read().split()
n, S = int(data[0]), int(data[1])
a = list(map(int, data[2:2 + n]))
count = 0
for mask in range(1 << n):
    if sum(a[i] for i in range(n) if mask >> i & 1) <= S:
        count += 1
print(count)
