# I5. Lặp lại: z[i] = độ dài tiền tố chung dài nhất của s và s[i..]. In mảng z (quy ước z[0] = n)
# và tổng z[1] + … + z[n−1] = tổng số lần các tiền tố của s xuất hiện lại ở vị trí khác 0.
# Hộp [l, r): đoạn s[l..r−1] trùng tiền tố s[0..r−l−1], với r lớn nhất đã biết. Với i trong hộp,
# s[i..r−1] trùng s[i−l..r−l−1] nên z[i] ≥ min(r − i, z[i − l]); chỉ so thêm khi đi qua r. Tổng O(n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("LAPLAI.INP"):
        sys.stdin = open("LAPLAI.INP", "r")
        sys.stdout = open("LAPLAI.OUT", "w")
    # @file-io-end
    s = sys.stdin.readline().strip()
    n = len(s)
    z = [0] * n
    z[0] = n
    l = r = 0  # hộp [l, r), lúc đầu rỗng
    total = 0
    for i in range(1, n):
        zi = 0
        if i < r:
            zi = min(r - i, z[i - l])  # @dung-lai
        while i + zi < n and s[zi] == s[i + zi]:
            zi += 1  # @mo-rong
        z[i] = zi
        if i + zi > r:
            l, r = i, i + zi  # @hop
        total += zi
    print(" ".join(map(str, z)))
    print(total)  # @in


main()
