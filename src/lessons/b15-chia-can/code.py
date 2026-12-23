# B15. Chia căn: gán một phần tử và hỏi tổng đoạn, mỗi thao tác O(√n)
import os
import sys
from math import isqrt


def main():
    # @file-io-begin
    if os.path.exists("CHIACAN.INP"):
        sys.stdin = open("CHIACAN.INP", "r")
        sys.stdout = open("CHIACAN.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    B = max(1, isqrt(n))  # kích thước khối
    # blk[b] = tổng các a[i] với i // B = b
    blk = [sum(a[b * B:(b + 1) * B]) for b in range((n + B - 1) // B)]  # @dung
    pos = 2 + n
    out = []
    for _ in range(q):
        if data[pos] == b"1":
            i, v = int(data[pos + 1]) - 1, int(data[pos + 2])
            pos += 3
            blk[i // B] += v - a[i]  # @gan
            a[i] = v
        else:
            l, r = int(data[pos + 1]) - 1, int(data[pos + 2]) - 1
            pos += 3
            bl, br = l // B, r // B
            # sum trên lát cắt chạy bằng C, nhanh hơn vòng for từng phần tử
            if bl == br:
                s = sum(a[l:r + 1])  # @cung-khoi
            else:
                s = sum(a[l:(bl + 1) * B])  # @le-trai
                s += sum(blk[bl + 1:br])  # @khoi
                s += sum(a[br * B:r + 1])  # @le-phai
            out.append(s)  # @in-kq
    sys.stdout.write("\n".join(map(str, out)) + ("\n" if out else ""))


main()
