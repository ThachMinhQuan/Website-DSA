# Vét cạn cho UCLN: thử mọi ước chung từ min(a, b) trở xuống.
import sys

data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    g = min(a, b)
    while a % g or b % g:
        g -= 1
    out.append(f"{g} {a * b // g}")
print("\n".join(out))
