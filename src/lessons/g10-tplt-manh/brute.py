# Vét cạn LOANTIN: bao đóng bắc cầu, u và v cùng thành phần khi đi được cả hai chiều.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
edges = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
reach = [[i == j for j in range(n + 1)] for i in range(n + 1)]
for u, v in edges:
    reach[u][v] = True
for k in range(1, n + 1):
    for i in range(1, n + 1):
        if reach[i][k]:
            for j in range(1, n + 1):
                if reach[k][j]:
                    reach[i][j] = True
label = [0] * (n + 1)
k = 0
for v in range(1, n + 1):
    if not label[v]:
        k += 1
        for w in range(v, n + 1):
            if reach[v][w] and reach[w][v]:
                label[w] = k
has_in = [False] * (k + 1)
for u, v in edges:
    if label[u] != label[v]:
        has_in[label[v]] = True
print(k)
print(" ".join(map(str, label[1:])))
print(sum(1 for c in range(1, k + 1) if not has_in[c]))
