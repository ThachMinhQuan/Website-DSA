# Vét cạn CHANDICH: thử mọi tập S chứa 1, không chứa n; đóng mọi tuyến từ S ra ngoài S.
# Lấy S có tổng chi phí nhỏ nhất (check.py chỉ kiểm tra tính hợp lệ của danh sách tuyến).
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
es = [(data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]) for i in range(m)]
mid = list(range(2, n))
best = None
for mask in range(1 << len(mid)):
    S = {1} | {mid[i] for i in range(len(mid)) if mask >> i & 1}
    ids = [i + 1 for i, (u, v, c) in enumerate(es) if u in S and v not in S]
    cost = sum(es[i - 1][2] for i in ids)
    if best is None or cost < best[0]:
        best = (cost, ids)
print(best[0])
print(" ".join(map(str, [len(best[1])] + best[1])))
