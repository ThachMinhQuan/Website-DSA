# Vét cạn: DSU, rồi đánh số thành phần theo đỉnh nhỏ nhất.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
par = list(range(n + 1))


def find(x):
    while par[x] != x:
        par[x] = par[par[x]]
        x = par[x]
    return x


for i in range(m):
    a, b = find(data[2 + 2 * i]), find(data[3 + 2 * i])
    if a != b:
        par[a] = b
label = {}
color = []
sizes = []
for v in range(1, n + 1):
    r = find(v)
    if r not in label:
        label[r] = len(label) + 1
        sizes.append(0)
    color.append(label[r])
    sizes[label[r] - 1] += 1
print(len(label))
print(*sizes)
print(*color)
