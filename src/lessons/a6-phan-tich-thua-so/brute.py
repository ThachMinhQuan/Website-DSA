# Vét cạn cho PHANTICH: thử chia từ 2 trở đi.
import sys

data = sys.stdin.read().split()
q = int(data[0])
out = []
for v in data[1:1 + q]:
    x = int(v)
    parts = []
    d = 2
    while x > 1:
        e = 0
        while x % d == 0:
            x //= d
            e += 1
        if e:
            parts.append(f"{d}^{e}" if e > 1 else str(d))
        d += 1
    out.append(" * ".join(parts))
print("\n".join(out))
