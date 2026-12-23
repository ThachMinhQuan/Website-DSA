# Vét cạn: BST bằng đối tượng và đệ quy (thêm, xoá trả về gốc mới của cây con). Cùng quy tắc xoá:
# nút hai con lấy khoá nhỏ nhất của cây con phải.
import sys

sys.setrecursionlimit(10000)


class Node:
    def __init__(self, k):
        self.k, self.l, self.r = k, None, None


def insert(t, x):
    if t is None:
        return Node(x)
    if x < t.k:
        t.l = insert(t.l, x)
    elif x > t.k:
        t.r = insert(t.r, x)
    return t


def delete(t, x):
    if t is None:
        return None
    if x < t.k:
        t.l = delete(t.l, x)
    elif x > t.k:
        t.r = delete(t.r, x)
    else:
        if t.l is None:
            return t.r
        if t.r is None:
            return t.l
        s = t.r
        while s.l:
            s = s.l
        t.k = s.k
        t.r = delete(t.r, s.k)
    return t


def depth(t, x, d=0):
    if t is None:
        return -1
    if x == t.k:
        return d
    return depth(t.l if x < t.k else t.r, x, d + 1)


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
    elif t == 2:
        root = delete(root, x)
    else:
        out.append(str(depth(root, x)))
acc = []
pre(root, acc)
out.append(" ".join(map(str, acc)) if acc else "EMPTY")
print("\n".join(out))
