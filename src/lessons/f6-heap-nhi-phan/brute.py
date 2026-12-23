# Vét cạn: giữ một list, lấy min bằng min() và remove. O(n) mỗi thao tác.
import sys

data = sys.stdin.read().split()
q = int(data[0])
items = []
out = []
pos = 1
for _ in range(q):
    t = data[pos]
    pos += 1
    if t == "1":
        items.append(int(data[pos]))
        pos += 1
    elif not items:
        out.append("EMPTY")
    elif t == "3":
        out.append(str(min(items)))
    else:
        m = min(items)
        items.remove(m)
        out.append(str(m))
out.append(str(len(items)))
print("\n".join(out))
