# Vét cạn cho PHANTICHLON: thử chia đến căn của phần còn lại.
import sys

data = sys.stdin.read().split()
q = int(data[0])
out = []
for n in map(int, data[1:1 + q]):
    if n == 1:
        out.append("1")
        continue
    parts = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            e = 0
            while n % d == 0:
                n //= d
                e += 1
            parts.append(f"{d}^{e}" if e > 1 else str(d))
        d += 1 if d == 2 else 2
    if n > 1:
        parts.append(str(n))
    out.append(" * ".join(parts))
print("\n".join(out))
