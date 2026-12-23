# Vét cạn: giữ hàng trong list Python, xoá và chèn bằng index (O(n) mỗi thao tác).
import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
line = list(range(1, n + 1))
pos = 2
for _ in range(q):
    if data[pos] == "1":
        x, y = int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        line.remove(y)
        line.insert(line.index(x) + 1, y)
    else:
        line.remove(int(data[pos + 1]))
        pos += 2
print(len(line))
if line:
    print(*line)
