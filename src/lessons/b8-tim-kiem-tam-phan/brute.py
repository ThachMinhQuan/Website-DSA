# Đối chiếu cho TAMPHAN: hàm chi phí tuyến tính từng khúc nên giá trị nhỏ nhất đạt tại một vị trí p_i.
# Tính chi phí tại mọi p_i, O(n^2).
import sys

data = sys.stdin.read().split()
n = int(data[0])
p = [int(v) for v in data[1:1 + 2 * n:2]]
w = [int(v) for v in data[2:2 + 2 * n:2]]
print(min(sum(w[j] * abs(x - p[j]) for j in range(n)) for x in p))
