# Vét cạn cho LUYTHUA: nhân b lần khi b nhỏ, dùng pow có sẵn khi b lớn.
import sys

data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    a, b, m = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
    if b <= 2000:
        r = 1 % m
        for _ in range(b):
            r = r * a % m
    else:
        r = pow(a, b, m)
    out.append(str(r))
print("\n".join(out))
