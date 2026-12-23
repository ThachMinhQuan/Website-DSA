# Vét cạn: thử mọi tập việc. Một tập làm kịp được khi xếp theo hạn tăng dần, việc thứ i (đếm từ 1) có hạn >= i.
import sys

data = sys.stdin.read().split()
n = int(data[0])
jobs = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
best = 0
for mask in range(1 << n):
    pick = sorted(jobs[i] for i in range(n) if mask >> i & 1)
    if all(d >= i + 1 for i, (d, _) in enumerate(pick)):
        best = max(best, sum(p for _, p in pick))
print(best)
