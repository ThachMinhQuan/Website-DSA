# Vét cạn: giữ danh sách mọi từ đã thêm, mỗi câu hỏi duyệt hết.
import sys

data = sys.stdin.read().split()
q = int(data[0])
words = []
out = []
for k in range(q):
    t, s = data[1 + 2 * k], data[2 + 2 * k]
    if t == "1":
        words.append(s)
    elif t == "2":
        out.append(str(sum(1 for w in words if w.startswith(s))))
    else:
        out.append(str(words.count(s)))
print("\n".join(out))
