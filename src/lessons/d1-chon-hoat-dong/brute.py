# Vét cạn: thử mọi tập con (n ≤ 15), giữ tập lớn nhất không có hai hoạt động chồng nhau.
import sys

data = sys.stdin.read().split()
n = int(data[0])
act = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
best = 0
for mask in range(1 << n):
    chosen = sorted(act[i] for i in range(n) if mask >> i & 1)
    if all(chosen[k][1] <= chosen[k + 1][0] for k in range(len(chosen) - 1)):
        best = max(best, len(chosen))
print(best)
