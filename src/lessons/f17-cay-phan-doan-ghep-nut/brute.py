# Vét cạn: Kadane trên đoạn cho mỗi câu hỏi.
import sys

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
a = [0] + data[2:2 + n]
out = []
p = 2 + n
for _ in range(q):
    t, u, v = data[p:p + 3]
    p += 3
    if t == 1:
        a[u] = v
    else:
        best = None
        cur = 0
        for i in range(u, v + 1):
            cur = max(a[i], cur + a[i])
            best = cur if best is None else max(best, cur)
        out.append(str(best))
print("\n".join(out))
