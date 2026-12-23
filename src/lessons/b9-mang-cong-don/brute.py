# Đối chiếu cho CONGDON: cộng thẳng mọi ô trong hình chữ nhật của từng truy vấn.
import sys

data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
a = [[int(data[3 + i * m + j]) for j in range(m)] for i in range(n)]
pos = 3 + n * m
out = []
for _ in range(q):
    r1, c1, r2, c2 = map(int, data[pos:pos + 4])
    pos += 4
    out.append(sum(a[i][j] for i in range(r1 - 1, r2) for j in range(c1 - 1, c2)))
print("\n".join(map(str, out)))
