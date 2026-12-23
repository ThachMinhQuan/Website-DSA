# I4. Khẩu hiệu: in hàm tiền tố của mẫu P, rồi đếm và liệt kê mọi vị trí P xuất hiện trong T.
# π[i] = độ dài tiền tố thật dài nhất của P[0..i] đồng thời là hậu tố của nó.
# Khi so khớp, T không bao giờ lùi: gặp ký tự lệch, mẫu nhảy sang phải sao cho
# phần đã khớp vẫn khớp (j = π[j − 1]). Tổng O(n + m).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("KHAUHIEU.INP"):
        sys.stdin = open("KHAUHIEU.INP", "r")
        sys.stdout = open("KHAUHIEU.OUT", "w")
    # @file-io-end
    t, p = sys.stdin.read().split()
    n, m = len(t), len(p)

    # Bước 1: hàm tiền tố của P
    pi = [0] * m
    for i in range(1, m):
        k = pi[i - 1]
        while k > 0 and p[i] != p[k]:
            k = pi[k - 1]  # @pi-lui
        if p[i] == p[k]:
            k += 1
        pi[i] = k  # @pi

    # Bước 2: chạy i trên T, j = số ký tự của P đang khớp
    pos = []
    j = 0
    for i in range(n):
        c = t[i]
        while j > 0 and c != p[j]:
            j = pi[j - 1]  # @lui
        if c == p[j]:
            j += 1  # @khop
        if j == m:
            pos.append(i - m + 2)  # @tim-thay
            j = pi[j - 1]

    out = [" ".join(map(str, pi)), str(len(pos))]  # @in
    if pos:
        out.append(" ".join(map(str, pos)))
    print("\n".join(out))


main()
