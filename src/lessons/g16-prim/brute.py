# Vét cạn CAPQUANG: thử mọi tập n - 1 cạnh, lấy tổng nhỏ nhất của tập nối liền mọi làng.
# Chỉ in tổng (hoặc -1); check.py kiểm tra mảng cha của lời giải.
import itertools
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
edges = [(data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]) for i in range(m)]
best = None
for comb in itertools.combinations(edges, n - 1):
    par = list(range(n + 1))

    def find(x):
        while par[x] != x:
            x = par[x]
        return x

    ok = True
    for u, v, _ in comb:
        a, b = find(u), find(v)
        if a == b:
            ok = False
            break
        par[a] = b
    if ok:
        s = sum(w for _, _, w in comb)
        if best is None or s < best:
            best = s
print(-1 if best is None else best)
