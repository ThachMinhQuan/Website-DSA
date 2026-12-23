# Vét cạn: (1) thử số lần dùng mỗi mệnh giá; (2) duyệt mọi tập con các tờ.
import sys

data = sys.stdin.read().split()
n, S = int(data[0]), int(data[1])
a = [int(x) for x in data[2 : 2 + n]]


def ways(i, rest):
    if i == n:
        return 1 if rest == 0 else 0
    total = 0
    k = 0
    while k * a[i] <= rest:
        total += ways(i + 1, rest - k * a[i])
        k += 1
    return total


sums = set()
for mask in range(1, 1 << n):
    sums.add(sum(a[i] for i in range(n) if mask >> i & 1))
print(ways(0, S) % 1000000007)
print(len(sums))
