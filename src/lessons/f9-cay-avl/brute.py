# Vét cạn: AVL đệ quy bằng đối tượng, đúng quy tắc xoay của đề (xoay kép khi cháu phía trong cao hơn).
import sys

sys.setrecursionlimit(10000)


class Node:
    def __init__(self, k):
        self.k, self.l, self.r, self.h = k, None, None, 1


def h(t):
    return t.h if t else 0


def upd(t):
    t.h = 1 + max(h(t.l), h(t.r))


def rot_right(t):  # con trái lên
    v = t.l
    t.l, v.r = v.r, t
    upd(t)
    upd(v)
    return v


def rot_left(t):  # con phải lên
    v = t.r
    t.r, v.l = v.l, t
    upd(t)
    upd(v)
    return v


def bal(t):
    upd(t)
    b = h(t.l) - h(t.r)
    if b >= 2:
        if h(t.l.r) > h(t.l.l):
            t.l = rot_left(t.l)
        return rot_right(t)
    if b <= -2:
        if h(t.r.l) > h(t.r.r):
            t.r = rot_right(t.r)
        return rot_left(t)
    return t


def insert(t, x):
    if t is None:
        return Node(x)
    if x < t.k:
        t.l = insert(t.l, x)
    elif x > t.k:
        t.r = insert(t.r, x)
    else:
        return t
    return bal(t)


def pre(t, acc):
    if t:
        acc.append(t.k)
        pre(t.l, acc)
        pre(t.r, acc)


data = sys.stdin.read().split()
q = int(data[0])
root = None
out = []
for k in range(q):
    t, x = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    if t == 1:
        root = insert(root, x)
    else:
        cur, d = root, 0
        while cur and cur.k != x:
            cur = cur.l if x < cur.k else cur.r
            d += 1
        out.append(str(d if cur else -1))
out.append(str(h(root)))
acc = []
pre(root, acc)
out.append(" ".join(map(str, acc)) if acc else "EMPTY")
print("\n".join(out))
