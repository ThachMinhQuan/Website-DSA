# Vét cạn: tham lam mô phỏng từng đồng một; tối ưu bằng tìm kiếm theo chiều rộng trên số tiền (mỗi cạnh là một đồng).
import sys
from collections import deque

data = sys.stdin.read().split()
k, S = int(data[0]), int(data[1])
coins = [int(x) for x in data[2 : 2 + k]]

rest, cnt = S, 0
while rest > 0:
    fit = [c for c in coins if c <= rest]
    if not fit:
        cnt = -1
        break
    rest -= max(fit)
    cnt += 1
print(cnt)

dist = {0: 0}
q = deque([0])
while q:
    v = q.popleft()
    for c in coins:
        w = v + c
        if w <= S and w not in dist:
            dist[w] = dist[v] + 1
            q.append(w)
print(dist.get(S, -1))
