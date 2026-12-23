# Vét cạn: thử mọi hành động mỗi ngày (mua / bán / không làm gì) theo đúng luật.
import sys

data = sys.stdin.read().split()
n = int(data[0])
p = [int(x) for x in data[1 : n + 1]]


def go(i, have, cool):
    if i == n:
        return 0
    best = go(i + 1, have, False)  # không làm gì
    if have:
        best = max(best, p[i] + go(i + 1, False, True))  # bán
    elif not cool:
        best = max(best, -p[i] + go(i + 1, True, False))  # mua
    return best


print(go(0, False, False))
