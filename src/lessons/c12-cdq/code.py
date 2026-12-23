# C12. Chia để trị CDQ: với mỗi j, đếm số i < j có a[i] ≤ a[j] và b[i] ≤ b[j]. O(n log² n)
# Chia theo chỉ số. Ở bước gộp: nửa trái (sắp theo a) cập nhật cây Fenwick theo b, nửa phải hỏi.
import os
import sys
from bisect import bisect_left


def main():
    # @file-io-begin
    if os.path.exists("CDQ.INP"):
        sys.stdin = open("CDQ.INP", "r")
        sys.stdout = open("CDQ.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1 : 2 * n + 1 : 2]]
    vals = sorted(int(x) for x in data[2 : 2 * n + 2 : 2])
    b = [bisect_left(vals, int(x)) + 1 for x in data[2 : 2 * n + 2 : 2]]  # nén b về 1..n
    bit = [0] * (n + 1)
    ans = [0] * n
    ord_ = list(range(n))  # sau cdq(l, r), đoạn [l, r) được sắp theo a

    def cdq(l, r):
        if r - l <= 1:
            return  # @co-so
        m = (l + r) // 2
        cdq(l, m)
        cdq(m, r)  # @chia
        i = l
        for j in range(m, r):
            oj = ord_[j]
            aj = a[oj]
            while i < m and a[ord_[i]] <= aj:
                p = b[ord_[i]]
                while p <= n:
                    bit[p] += 1  # @cap-nhat
                    p += p & -p
                i += 1
            p = b[oj]
            s = 0
            while p > 0:
                s += bit[p]
                p -= p & -p
            ans[oj] += s  # @hoi
        for k in range(l, i):
            p = b[ord_[k]]
            while p <= n:
                bit[p] -= 1  # @xoa
                p += p & -p
        # trộn hai nửa theo a; sorted ổn định giữ nửa trái trước khi a bằng nhau
        ord_[l:r] = sorted(ord_[l:r], key=a.__getitem__)  # @tron

    cdq(0, n)
    print(*ans)  # @in-kq


main()
