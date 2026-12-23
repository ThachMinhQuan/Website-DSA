# Vét cạn cho NGUYENTO: thử mọi d từ 2 trở đi (không bỏ số chẵn).
import sys

data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    n = int(data[1 + k])
    d = 2
    while d * d <= n and n % d:
        d += 1
    if d * d > n:
        d = n
    out.append("YES" if d == n else f"NO {d}")
print("\n".join(out))
