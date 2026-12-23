# Vét cạn cho NGHICHDAO: thử mọi x từ 0 đến m - 1 (dữ liệu nhỏ).
import sys

data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    a, m = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    ans = -1
    for x in range(m):
        if a * x % m == 1:
            ans = x
            break
    out.append(str(ans))
print("\n".join(out))
