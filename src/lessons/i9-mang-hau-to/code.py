# I9. Hậu tố: in mảng hậu tố của s (vị trí bắt đầu các hậu tố theo thứ tự từ điển), số xâu con khác nhau,
# và mảng LCP (tiền tố chung dài nhất của hai hậu tố liền nhau trong mảng hậu tố).
# Nhân đôi: sau vòng có độ dài k, rank[i] là hạng của k ký tự đầu của hậu tố i. Hạng cho 2k ký tự
# = cặp (rank[i], rank[i + k]): sắp theo cặp rồi đánh hạng lại. O(n log² n).
# Kasai: đi i theo thứ tự trong xâu, LCP giảm tối đa 1 mỗi bước nên tổng O(n).
# Số xâu con khác nhau = n(n + 1)/2 − tổng LCP (mỗi hậu tố góp các tiền tố chưa trùng với hậu tố đứng trước).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("HAUTO.INP"):
        sys.stdin = open("HAUTO.INP", "r")
        sys.stdout = open("HAUTO.OUT", "w")
    # @file-io-end
    s = sys.stdin.readline().strip()
    n = len(s)
    sa = list(range(n))
    rnk = [ord(c) for c in s]
    k = 1
    while True:
        # khoá cặp (rnk[i], rnk[i + k]) gộp thành một số: hạng < n + 128, phần sau +1 để −1 thành 0
        base = max(rnk) + 2
        key = [rnk[i] * base + (rnk[i + k] + 1 if i + k < n else 0) for i in range(n)]
        sa.sort(key=key.__getitem__)  # @sap-xep
        tmp = [0] * n
        for t in range(1, n):
            tmp[sa[t]] = tmp[sa[t - 1]] + (key[sa[t]] != key[sa[t - 1]])  # @hang
        rnk = tmp
        if rnk[sa[n - 1]] == n - 1:  # mọi hạng đã khác nhau
            break
        k *= 2
    lcp = [0] * n
    total = 0
    h = 0
    for i in range(n):
        if rnk[i] == 0:
            h = 0
            continue
        j = sa[rnk[i] - 1]  # hậu tố đứng ngay trước hậu tố i
        while i + h < n and j + h < n and s[i + h] == s[j + h]:
            h += 1
        lcp[rnk[i]] = h  # @lcp
        total += h
        if h > 0:
            h -= 1
    out = [" ".join(str(x + 1) for x in sa), str(n * (n + 1) // 2 - total)]  # @in
    if n > 1:
        out.append(" ".join(map(str, lcp[1:])))
    print("\n".join(out))


main()
