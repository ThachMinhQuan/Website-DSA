# Đối chiếu cho NGHICHTHE: đếm thẳng mọi cặp i < j có a[i] > a[j], O(n^2).
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
print(sum(1 for i in range(n) for j in range(i + 1, n) if a[i] > a[j]))
