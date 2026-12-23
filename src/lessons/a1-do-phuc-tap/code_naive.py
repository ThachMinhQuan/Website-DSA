# A1. Bản ngây thơ O(n^2), chỉ để đo thời gian so với bản nhanh
import sys

data = sys.stdin.buffer.read().split()
n, S = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
ans = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] + a[j] == S:
            ans += 1
print(ans)
