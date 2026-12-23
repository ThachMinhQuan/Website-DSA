# H6. Tuần tra: đặt lại mức nguy hiểm của một trạm, hỏi mức lớn nhất trên đường đi giữa hai trạm (cây).
# Phân rã nặng nhẹ: mỗi đỉnh chọn con nặng (cây con lớn nhất); các cạnh nặng nối thành chuỗi.
# Đánh số pos sao cho mỗi chuỗi là một đoạn liên tiếp. Đường u–v cắt thành O(log n) đoạn chuỗi,
# mỗi đoạn hỏi max trên cây phân đoạn: O(log² n) mỗi câu hỏi.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("TUANTRA.INP"):
        sys.stdin = open("TUANTRA.INP", "r")
        sys.stdout = open("TUANTRA.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    a = [0] + data[2:2 + n]
    adj = [[] for _ in range(n + 1)]
    p = 2 + n
    for _ in range(n - 1):
        u, v = data[p], data[p + 1]
        p += 2
        adj[u].append(v)
        adj[v].append(u)
    order = [1]
    par = [0] * (n + 1)
    dep = [0] * (n + 1)
    for u in order:
        for v in adj[u]:
            if v != par[u]:
                par[v] = u
                dep[v] = dep[u] + 1
                order.append(v)
    sz = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for i in range(n - 1, 0, -1):
        v = order[i]
        sz[par[v]] += sz[v]
    for i in range(n - 1, 0, -1):  # chọn con nặng: cây con lớn nhất, gặp trước được ưu tiên
        v = order[i]
        pv = par[v]
        if heavy[pv] == 0 or sz[v] >= sz[heavy[pv]]:
            heavy[pv] = v  # @nang
    head = [0] * (n + 1)
    pos = [0] * (n + 1)
    cur = 0
    for v in order:
        if v == 1 or heavy[par[v]] != v:  # v mở đầu một chuỗi
            u = v
            while u:
                head[u] = v
                pos[u] = cur  # @chuoi
                cur += 1
                u = heavy[u]
    NEG = -(1 << 60)
    seg = [NEG] * (2 * n)  # cây phân đoạn max, lá ở seg[n + pos]
    for v in range(1, n + 1):
        seg[n + pos[v]] = a[v]
    for i in range(n - 1, 0, -1):
        seg[i] = max(seg[2 * i], seg[2 * i + 1])

    def query(l, r):  # max trên [l, r]
        res = NEG
        l += n
        r += n + 1
        while l < r:
            if l & 1:
                if seg[l] > res:
                    res = seg[l]
                l += 1
            if r & 1:
                r -= 1
                if seg[r] > res:
                    res = seg[r]
            l >>= 1
            r >>= 1
        return res

    out = []
    for _ in range(q):
        t, u, v = data[p], data[p + 1], data[p + 2]
        p += 3
        if t == 1:
            i = pos[u] + n
            seg[i] = v  # @sua
            i >>= 1
            while i:
                seg[i] = max(seg[2 * i], seg[2 * i + 1])
                i >>= 1
            continue
        res = NEG
        while head[u] != head[v]:
            if dep[head[u]] < dep[head[v]]:
                u, v = v, u
            res = max(res, query(pos[head[u]], pos[u]))  # @doan
            u = par[head[u]]
        if dep[u] > dep[v]:
            u, v = v, u
        res = max(res, query(pos[u], pos[v]))  # @cuoi
        out.append(res)  # @in
    print("\n".join(map(str, out)))


main()
