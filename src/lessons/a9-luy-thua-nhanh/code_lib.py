# A9. Bản dùng hàm pow(a, b, m) có sẵn của Python (cùng thuật toán, viết bằng C)
import sys

data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for k in range(q):
    a, b, m = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
    out.append(str(pow(a, b, m)))
sys.stdout.write("\n".join(out) + "\n")
