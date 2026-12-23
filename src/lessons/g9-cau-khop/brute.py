# Vét cạn MANGCAP: bỏ thử từng đỉnh / từng cạnh rồi đếm số thành phần liên thông.
import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
edges = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]


def components(skip_vertex, skip_edge):
    par = list(range(n + 1))

    def find(x):
        while par[x] != x:
            x = par[x]
        return x

    for i, (u, v) in enumerate(edges):
        if i == skip_edge or u == skip_vertex or v == skip_vertex:
            continue
        par[find(u)] = find(v)
    return len({find(x) for x in range(1, n + 1) if x != skip_vertex})


base = components(0, -1)
cuts = [x for x in range(1, n + 1) if components(x, -1) > base]
bridges = sorted((min(u, v), max(u, v)) for i, (u, v) in enumerate(edges) if components(0, i) > base)
print(" ".join(map(str, [len(cuts)] + cuts)))
print(len(bridges))
for a, b in bridges:
    print(a, b)
