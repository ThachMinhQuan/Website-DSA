# Vét cạn DONRAC: thử mọi tập hàng + cột (R + C nhỏ), lấy tập nhỏ nhất phủ mọi ô có rác.
# Đồng thời tính cặp ghép lớn nhất bằng QHĐ bitmask để kiểm tra định lý König (phải bằng nhau).
import sys

data = list(map(int, sys.stdin.read().split()))
R, C, m = data[0], data[1], data[2]
cells = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
best = None
for mask in range(1 << (R + C)):
    size = bin(mask).count("1")
    if best is not None and size >= best[0]:
        continue
    if all(mask >> (r - 1) & 1 or mask >> (R + c - 1) & 1 for r, c in cells):
        best = (size, mask)
size, mask = best
adj = [[] for _ in range(R + 1)]
for r, c in cells:
    adj[r].append(c)
dp = {0: 0}
for r in range(1, R + 1):
    nd = dict(dp)
    for used, val in dp.items():
        for c in adj[r]:
            if not used >> c & 1:
                key = used | 1 << c
                if nd.get(key, -1) < val + 1:
                    nd[key] = val + 1
    dp = nd
assert max(dp.values()) == size, "König sai?"
rows = [r for r in range(1, R + 1) if mask >> (r - 1) & 1]
cols = [c for c in range(1, C + 1) if mask >> (R + c - 1) & 1]
print(size)
print(" ".join(map(str, [len(rows)] + rows)))
print(" ".join(map(str, [len(cols)] + cols)))
