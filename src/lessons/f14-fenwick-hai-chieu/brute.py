# Vét cạn: cộng trực tiếp, mỗi câu hỏi cộng cả hình chữ nhật.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m, q = data[0], data[1], data[2]
g = [[0] * (m + 1) for _ in range(n + 1)]
out = []
pos = 3
for _ in range(q):
    if data[pos] == 1:
        x, y, v = data[pos + 1:pos + 4]
        g[x][y] += v
        pos += 4
    else:
        x1, y1, x2, y2 = data[pos + 1:pos + 5]
        pos += 5
        out.append(str(sum(sum(g[i][y1:y2 + 1]) for i in range(x1, x2 + 1))))
print("\n".join(out))
