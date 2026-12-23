# Vét cạn BETAC: có vòng khi và chỉ khi có cạnh u -> v mà từ v đi tới được u (bao đóng bắc cầu).
# Chỉ in YES / NO; trình chấm check.py kiểm tra vòng mà lời giải đưa ra.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
edges = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
reach = [[False] * (n + 1) for _ in range(n + 1)]
for u in range(1, n + 1):
    reach[u][u] = True
for u, v in edges:
    reach[u][v] = True
for k in range(1, n + 1):
    for i in range(1, n + 1):
        if reach[i][k]:
            for j in range(1, n + 1):
                if reach[k][j]:
                    reach[i][j] = True
print("YES" if any(reach[v][u] for u, v in edges) else "NO")
