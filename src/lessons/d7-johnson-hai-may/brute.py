# Vét cạn: thử mọi thứ tự làm việc, tính thời điểm xong.
import sys
from itertools import permutations

data = sys.stdin.read().split()
n = int(data[0])
jobs = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
best = None
for p in permutations(jobs):
    t1 = t2 = 0
    for a, b in p:
        t1 += a
        t2 = max(t2, t1) + b
    best = t2 if best is None else min(best, t2)
print(best)
