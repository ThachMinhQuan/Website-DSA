# Vét cạn: min, max trực tiếp trên từng cửa sổ. O(n*k).
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2 : 2 + n]]
print(*[min(a[i : i + k]) for i in range(n - k + 1)])
print(*[max(a[i : i + k]) for i in range(n - k + 1)])
