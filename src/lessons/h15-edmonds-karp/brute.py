# Vét cạn TIEPNUOC theo định lý luồng cực đại – lát cắt cực tiểu: thử mọi tập S chứa 1, không chứa n,
# lát cắt = tổng sức chứa các ống đi từ S ra ngoài S. Đáp án là lát cắt nhỏ nhất.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
es = [(data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]) for i in range(m)]
best = None
mid = list(range(2, n))
for mask in range(1 << len(mid)):
    S = {1} | {mid[i] for i in range(len(mid)) if mask >> i & 1}
    cut = sum(c for u, v, c in es if u in S and v not in S)
    if best is None or cut < best:
        best = cut
print(best)
