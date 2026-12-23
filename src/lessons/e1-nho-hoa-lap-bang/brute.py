# Vét cạn: đệ quy thuần (không nhớ), đếm mọi dãy bước có tổng đúng n.
import sys

sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2 : 2 + k]]


def ways(i):
    if i == 0:
        return 1
    return sum(ways(i - s) for s in a if s <= i)


print(ways(n) % 1_000_000_007)
