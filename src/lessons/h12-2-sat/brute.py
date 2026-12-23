# Vét cạn CHONCA: thử mọi cách chọn ca (n nhỏ), lấy cách đầu tiên thoả mọi yêu cầu.
# Đáp án có thể khác lời giải chính; check.py chỉ kiểm tra tính hợp lệ.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
cl = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]


def val(mask, a):
    x = mask >> (abs(a) - 1) & 1
    return x == 1 if a > 0 else x == 0


for mask in range(1 << n):
    if all(val(mask, a) or val(mask, b) for a, b in cl):
        print("YES")
        print(" ".join(str(mask >> i & 1) for i in range(n)))
        break
else:
    print("NO")
