# Vét cạn cho DOICOSO: dùng int(s, b) của Python và đổi sang b2 bằng cách thử chữ số từ hàng cao nhất.
import sys

DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    s, b1, b2 = data[1 + 3 * k], int(data[2 + 3 * k]), int(data[3 + 3 * k])
    x = int(s, b1)
    p = 1
    while p * b2 <= x:
        p *= b2
    res = ""
    while p >= 1:
        d = 0
        while (d + 1) * p <= x:
            d += 1
        res += DIGITS[d]
        x -= d * p
        p //= b2
    out.append(res)
print("\n".join(out))
