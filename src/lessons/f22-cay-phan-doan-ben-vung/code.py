# F22. Sổ điểm nhiều phiên bản: cây phân đoạn bền vững (persistent).
# Sửa một ô chỉ đổi các nút trên đường gốc → lá (~log n nút). Thay vì sửa tại chỗ, ta SAO các nút đó
# thành nút mới; mọi nút khác dùng chung với phiên bản cũ. Mỗi phiên bản chỉ là một gốc.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("SODIEM.INP"):
        sys.stdin = open("SODIEM.INP", "r")
        sys.stdout = open("SODIEM.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]
    L, R, S = [], [], []  # con trái, con phải, tổng đoạn của từng nút

    def build(lo, hi):
        u = len(S)
        L.append(0)
        R.append(0)
        S.append(a[lo])
        if lo == hi:
            return u
        mid = (lo + hi) // 2
        l = build(lo, mid)
        r = build(mid + 1, hi)
        L[u] = l
        R[u] = r
        S[u] = S[l] + S[r]  # @xay
        return u

    def prefix(u, r):
        # tổng a[1..r] trong phiên bản có gốc u: một đường đi từ gốc xuống
        if r <= 0:
            return 0
        s = 0
        lo, hi = 1, n
        while True:
            if r >= hi:
                return s + S[u]  # @tron
            mid = (lo + hi) // 2
            if r <= mid:
                u = L[u]
                hi = mid
            else:
                s += S[L[u]]  # @cong-trai
                u = R[u]
                lo = mid + 1

    root = [build(1, n)]  # phiên bản 0
    out = []
    p = 2 + n
    for _ in range(q):
        t, v, p1, p2 = int(data[p]), int(data[p + 1]), int(data[p + 2]), int(data[p + 3])
        p += 4
        if t == 2:
            out.append(prefix(root[v], p2) - prefix(root[v], p1 - 1))  # @hoi
            continue
        # 1 v i x: phiên bản mới = phiên bản v nhưng a[i] = x
        i, u, lo, hi = p1, root[v], 1, n
        path, dirs = [], []
        while lo < hi:
            mid = (lo + hi) // 2
            path.append(u)
            dirs.append(i > mid)
            u = R[u] if i > mid else L[u]  # @cu
            if i > mid:
                lo = mid + 1
            else:
                hi = mid
        path.append(u)
        delta = p2 - S[u]  # @lech
        base = len(S)
        for k, old in enumerate(path):
            w = len(S)
            L.append(L[old])
            R.append(R[old])
            S.append(S[old] + delta)  # @sao
            if k:
                (R if dirs[k - 1] else L)[w - 1] = w  # @noi
        root.append(base)  # @ban-moi
    print("\n".join(map(str, out)))


main()
