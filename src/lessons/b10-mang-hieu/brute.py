# Đối chiếu cho MANGHIEU: cộng thẳng v vào từng ô của mỗi hình chữ nhật.
import sys

data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
a = [[0] * m for _ in range(n)]
pos = 3
for _ in range(k):
    r1, c1, r2, c2, v = map(int, data[pos:pos + 5])
    pos += 5
    for i in range(r1 - 1, r2):
        for j in range(c1 - 1, c2):
            a[i][j] += v
print("\n".join(" ".join(map(str, row)) for row in a))
