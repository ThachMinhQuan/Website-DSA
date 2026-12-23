# Vét cạn: list Python, chèn đầu bằng insert(0, x) và lấy đầu bằng pop(0).
import sys

data = sys.stdin.read().split()
K, q = int(data[0]), int(data[1])
d = []
out = []
pos = 2
for _ in range(q):
    t = int(data[pos])
    pos += 1
    if t <= 2:
        x = int(data[pos])
        pos += 1
        if len(d) == K:
            out.append("FULL")
        elif t == 1:
            d.append(x)
        else:
            d.insert(0, x)
    else:
        if not d:
            out.append("EMPTY")
        elif t == 3:
            out.append(str(d.pop(0)))
        else:
            out.append(str(d.pop()))
out.append(str(len(d)))
print("\n".join(out))
