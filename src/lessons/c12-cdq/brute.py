# Vét cạn O(n^2).
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(data[1 + 2 * i]) for i in range(n)]
b = [int(data[2 + 2 * i]) for i in range(n)]
print(*[sum(1 for i in range(j) if a[i] <= a[j] and b[i] <= b[j]) for j in range(n)])
