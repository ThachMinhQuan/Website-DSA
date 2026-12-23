# Vét cạn: thử mọi dãy con của xâu ngắn hơn (từ dài tới ngắn), kiểm tra có là dãy con của xâu kia.
import sys
from itertools import combinations

s, t = sys.stdin.read().split()[:2]
a, b = (s, t) if len(s) <= len(t) else (t, s)


def is_sub(x, y):
    it = iter(y)
    return all(c in it for c in x)


for L in range(len(a), -1, -1):
    found = None
    for idx in combinations(range(len(a)), L):
        cand = "".join(a[i] for i in idx)
        if is_sub(cand, b):
            found = cand
            break
    if found is not None:
        print(L)
        print(found)
        break
