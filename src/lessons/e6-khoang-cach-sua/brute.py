# Kiểm tra bằng tìm kiếm theo chiều rộng trên các xâu: mỗi cạnh là một phép chèn/xóa/thay.
# Chỉ dùng cho xâu rất ngắn và bảng chữ cái nhỏ (các ký tự có trong s và t).
import sys
from collections import deque

s, t = sys.stdin.read().split()[:2]
alpha = sorted(set(s + t))
limit = len(s) + len(t)
dist = {s: 0}
q = deque([s])
while q:
    x = q.popleft()
    if x == t:
        break
    d = dist[x]
    nxt = []
    for i in range(len(x)):
        nxt.append(x[:i] + x[i + 1 :])  # xóa
        for c in alpha:
            if c != x[i]:
                nxt.append(x[:i] + c + x[i + 1 :])  # thay
    if len(x) < max(len(s), len(t)) + 1:
        for i in range(len(x) + 1):
            for c in alpha:
                nxt.append(x[:i] + c + x[i:])  # chèn
    for y in nxt:
        if y not in dist and len(y) <= limit:
            dist[y] = d + 1
            q.append(y)
print(dist[t])
