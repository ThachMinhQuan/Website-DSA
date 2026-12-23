# Đối chiếu CAPTREO: xét mọi cặp điểm, O(n²).
import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
p = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
print(max(((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 for a in p for b in p), default=0))
