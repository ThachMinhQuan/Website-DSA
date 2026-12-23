# F24. Cảm biến trên tuyến cáp: cây phân đoạn cấp phát động trên miền [1, 10^9].
# Cây đầy đủ cần 2·10^9 nút, không thể dựng. Ta chỉ tạo nút khi có điểm rơi vào đoạn của nó:
# mỗi lần cộng điểm tạo tối đa ~30 nút, nút chưa có coi như tổng 0.
import os
import sys

MAXC = 10**9


def main():
    # @file-io-begin
    if os.path.exists("CAMBIEN.INP"):
        sys.stdin = open("CAMBIEN.INP", "r")
        sys.stdout = open("CAMBIEN.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    q = data[0]
    ch = [0, 0, 0, 0]  # ch[2u + d]: con trái (d = 0), con phải (d = 1); nút 0 "không có", nút 1 là gốc
    S = [0, 0]  # tổng đoạn của từng nút

    def add(p, x):
        # cộng x vào vị trí p: mọi nút trên đường gốc → lá đều chứa p
        u, lo, hi = 1, 1, MAXC
        while True:
            S[u] += x  # @cong
            if lo == hi:
                return
            mid = (lo + hi) // 2
            d = 1 if p > mid else 0
            if not ch[2 * u + d]:
                w = len(S)  # @tao
                S.append(0)
                ch.extend((0, 0))
                ch[2 * u + d] = w
            u = ch[2 * u + d]  # @xuong
            if d:
                lo = mid + 1
            else:
                hi = mid

    def prefix(r):
        # tổng các vị trí 1..r: một đường đi từ gốc
        if r <= 0:
            return 0
        s = 0
        u, lo, hi = 1, 1, MAXC
        while u:
            if r >= hi:
                return s + S[u]  # @tron
            mid = (lo + hi) // 2
            if r <= mid:
                u = ch[2 * u]
                hi = mid
            else:
                s += S[ch[2 * u]]  # @cong-trai
                u = ch[2 * u + 1]
                lo = mid + 1
        return s  # @het

    out = []
    for j in range(q):
        t, a, b = data[1 + 3 * j], data[2 + 3 * j], data[3 + 3 * j]
        if t == 1:
            add(a, b)
        else:
            out.append(prefix(b) - prefix(a - 1))  # @hoi
    print("\n".join(map(str, out)))


main()
