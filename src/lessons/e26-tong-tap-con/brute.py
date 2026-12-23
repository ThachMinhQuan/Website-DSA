# Vét cạn: thử mọi cặp O(n^2).
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[2 : 2 + n]]
print(sum(1 for i in range(n) for j in range(i + 1, n) if a[i] & a[j] == 0))
