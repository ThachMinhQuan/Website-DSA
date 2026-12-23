# Vét cạn: giữ mọi thùng trong một danh sách, mỗi câu hỏi duyệt toàn bộ.
import sys

data = sys.stdin.read().split()
q = int(data[0])
items = []
out = []
for k in range(q):
    t, x = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    if t == 1:
        items.append(x)
    elif t == 2:
        if x in items:
            items.remove(x)
    elif t == 3:
        c = [v for v in items if v >= x]
        out.append(str(min(c) if c else -1))
    else:
        out.append(str(items.count(x)))
out.append(f"{len(set(items))} {len(items)}")
print("\n".join(out))
