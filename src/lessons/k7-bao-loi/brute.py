# Đối chiếu HANGRAO bằng định nghĩa: cạnh có hướng a→b thuộc bao (ngược chiều kim đồng hồ) khi mọi điểm khác
# nằm bên trái hoặc trên đoạn ab, và không điểm nào thẳng hàng nằm ngoài đoạn. Nối các cạnh thành vòng. O(n³).
import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
p = sorted(set((data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)))


def cross(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])


def between(a, b, c):  # c thẳng hàng với a, b: c nằm trên đoạn ab
    return min(a[0], b[0]) <= c[0] <= max(a[0], b[0]) and min(a[1], b[1]) <= c[1] <= max(a[1], b[1])


if len(p) == 1:
    h = p
else:
    nxt = {}
    for a in p:
        for b in p:
            if a == b:
                continue
            ok = True
            for c in p:
                cr = cross(a, b, c)
                if cr < 0 or (cr == 0 and not between(a, b, c)):
                    ok = False
                    break
            if ok:
                nxt[a] = b
    if not nxt:  # mọi điểm thẳng hàng: không cạnh nào thoả (vì luôn có điểm cùng đường ngoài đoạn khi đi ngược)
        h = [p[0], p[-1]]
    else:
        h = [p[0]]
        while nxt[h[-1]] != p[0]:
            h.append(nxt[h[-1]])
s2 = 0
for i in range(len(h)):
    a, b = h[i], h[(i + 1) % len(h)]
    s2 += a[0] * b[1] - b[0] * a[1]
print(len(h))
for x, y in h:
    print(x, y)
print(f"{s2 // 2}{'.5' if s2 % 2 else ''}")
