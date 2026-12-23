# Đối chiếu CHIAQUA: thử mọi cách gán 2^n (itertools.product), tham lam viết lại bằng chỉ số nhóm nhẹ nhất.
import itertools
import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]
best = min(abs(sum(x if side else -x for x, side in zip(a, sides))) for sides in itertools.product((0, 1), repeat=n))
groups = [0, 0]
for x in sorted(a, reverse=True):
    k = 0 if groups[0] <= groups[1] else 1
    groups[k] += x
print(best, abs(groups[0] - groups[1]))
