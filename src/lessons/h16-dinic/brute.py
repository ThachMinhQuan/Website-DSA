# Vét cạn BANGTHONG: lát cắt nhỏ nhất. Thử mọi tập S chứa s, không chứa t;
# cáp hai chiều nên mọi cáp có đúng một đầu trong S đều bị cắt.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m, s, t = data[0], data[1], data[2], data[3]
es = [(data[4 + 3 * i], data[5 + 3 * i], data[6 + 3 * i]) for i in range(m)]
others = [v for v in range(1, n + 1) if v not in (s, t)]
best = None
for mask in range(1 << len(others)):
    S = {s} | {others[i] for i in range(len(others)) if mask >> i & 1}
    cut = sum(c for u, v, c in es if (u in S) != (v in S))
    if best is None or cut < best:
        best = cut
print(best)
