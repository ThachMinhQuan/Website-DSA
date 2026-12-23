# Vét cạn GHEPVIEC: QHĐ trên tập việc đã dùng, best[i][mask] = số cặp lớn nhất khi xét i bạn đầu.
# In một cặp ghép lớn nhất (có thể khác lời giải chính; check.py kiểm tra tính hợp lệ).
import sys

data = list(map(int, sys.stdin.read().split()))
n, k, m = data[0], data[1], data[2]
adj = [[] for _ in range(n + 1)]
for i in range(m):
    adj[data[3 + 2 * i]].append(data[4 + 2 * i])
NEG = -1
best = [[NEG] * (1 << k) for _ in range(n + 1)]
best[0][0] = 0
for i in range(1, n + 1):
    for mask in range(1 << k):
        if best[i - 1][mask] == NEG:
            continue
        b = best[i - 1][mask]
        best[i][mask] = max(best[i][mask], b)
        for v in adj[i]:
            if not mask >> (v - 1) & 1:
                nm = mask | 1 << (v - 1)
                best[i][nm] = max(best[i][nm], b + 1)
mask = max(range(1 << k), key=lambda s: best[n][s])
total = best[n][mask]
ans = [0] * (n + 1)
for i in range(n, 0, -1):
    if best[i - 1][mask] == best[i][mask]:
        continue
    for v in adj[i]:
        bit = 1 << (v - 1)
        if mask & bit and best[i - 1][mask ^ bit] == best[i][mask] - 1:
            ans[i] = v
            mask ^= bit
            break
print(total)
print(" ".join(map(str, ans[1:])))
