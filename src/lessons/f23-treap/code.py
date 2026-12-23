# F23. Bảng xếp hạng: Treap với tách (split) và ghép (merge).
# Treap là cây nhị phân tìm kiếm theo KHOÁ, đồng thời là đống (heap) theo ĐỘ ƯU TIÊN ngẫu nhiên:
# cha luôn có độ ưu tiên lớn hơn con. Độ ưu tiên ngẫu nhiên giữ cây cao O(log n) với xác suất rất lớn.
# Mọi thao tác đều quy về hai phép: tách theo khoá và ghép hai cây (mọi khoá cây trái < cây phải).
import os
import random
import sys

key, pri, L, R, sz = [0], [0.0], [0], [0], [0]  # nút 0 là nút rỗng, cỡ 0


def new_node(x):
    key.append(x)
    pri.append(random.random())
    L.append(0)
    R.append(0)
    sz.append(1)
    return len(key) - 1


def split(t, x):
    # tách cây t thành (các khoá < x, các khoá >= x)
    if not t:
        return 0, 0
    if key[t] < x:
        R[t], b = split(R[t], x)  # @tach-phai
        sz[t] = 1 + sz[L[t]] + sz[R[t]]
        return t, b
    a, L[t] = split(L[t], x)  # @tach-trai
    sz[t] = 1 + sz[L[t]] + sz[R[t]]
    return a, t


def merge(a, b):
    # ghép a và b, biết mọi khoá của a nhỏ hơn mọi khoá của b
    if not a or not b:
        return a or b
    if pri[a] > pri[b]:
        R[a] = merge(R[a], b)  # @ghep-a
        sz[a] = 1 + sz[L[a]] + sz[R[a]]
        return a
    L[b] = merge(a, L[b])  # @ghep-b
    sz[b] = 1 + sz[L[b]] + sz[R[b]]
    return b


def main():
    # @file-io-begin
    if os.path.exists("XEPHANG.INP"):
        sys.stdin = open("XEPHANG.INP", "r")
        sys.stdout = open("XEPHANG.OUT", "w")
    # @file-io-end
    random.seed(20240601)
    data = list(map(int, sys.stdin.buffer.read().split()))
    q = data[0]
    root = 0
    out = []
    for j in range(q):
        t, x = data[1 + 2 * j], data[2 + 2 * j]
        if t == 1:
            a, b = split(root, x)  # @chen-tach
            root = merge(merge(a, new_node(x)), b)  # @chen-ghep
        elif t == 2:
            a, b = split(root, x)
            m, c = split(b, x + 1)  # @xoa-tach
            # m chứa mọi khoá bằng x: bỏ gốc của m (một lần xuất hiện) bằng cách ghép hai con
            if m:
                m = merge(L[m], R[m])  # @xoa-bo
            root = merge(a, merge(m, c))  # @xoa-ghep
        else:
            k, u = x, root
            if k > sz[root]:
                out.append(-1)  # @thieu
                continue
            while k != sz[L[u]] + 1:
                if k <= sz[L[u]]:
                    u = L[u]  # @di-trai
                else:
                    k -= sz[L[u]] + 1  # @di-phai
                    u = R[u]
            out.append(key[u])  # @thu-k
    print("\n".join(map(str, out)))


sys.setrecursionlimit(10000)
main()
