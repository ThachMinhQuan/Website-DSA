# Vét cạn: thử mọi thứ tự gộp hai đống kề nhau (đệ quy trên danh sách đống).
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1 : 1 + n]]


def go(piles):
    if len(piles) == 1:
        return 0
    best = None
    for i in range(len(piles) - 1):
        s = piles[i] + piles[i + 1]
        c = s + go(piles[:i] + [s] + piles[i + 2 :])
        if best is None or c < best:
            best = c
    return best


print(go(a))
