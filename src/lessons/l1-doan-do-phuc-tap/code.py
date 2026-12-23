# L1. Kịp giờ: máy chấm làm khoảng 10^8 phép tính mỗi giây. Với mỗi truy vấn (n, T), xét lần lượt các lớp
# n!, 2^n, n^4, n^3, n^2, n*sqrt(n), n*log(n), n, sqrt(n), log(n) và in lớp đầu tiên có số phép tính ≤ T·10^8.
# sqrt(n) là phần nguyên căn bậc hai, log(n) là số chữ số nhị phân của n. Python có số nguyên lớn, nhưng
# vẫn dừng sớm khi tính n! để không phải nhân tới n = 10^18.
import os
import sys
from math import isqrt

NAMES = ["n!", "2^n", "n^4", "n^3", "n^2", "n*sqrt(n)", "n*log(n)", "n", "sqrt(n)", "log(n)"]


def fits(c, n, B):
    if c == 0:  # n! : nhân dần, vượt B thì dừng ngay
        x = 1
        for k in range(2, n + 1):
            x *= k
            if x > B:
                return False
        return True
    if c == 1:
        return n <= 62 and (1 << n) <= B
    if c in (2, 3, 4):
        return n ** (6 - c) <= B
    if c == 5:
        return n * isqrt(n) <= B
    if c == 6:
        return n * n.bit_length() <= B
    if c == 7:
        return n <= B
    if c == 8:
        return isqrt(n) <= B
    return True  # log(n) ≤ 60 luôn kịp


def main():
    # @file-io-begin
    if os.path.exists("KIPGIO.INP"):
        sys.stdin = open("KIPGIO.INP", "r")
        sys.stdout = open("KIPGIO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        n, T = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        B = T * 100000000  # @ngan-sach
        c = 0
        while not fits(c, n, B):
            c += 1  # @thu
        out.append(NAMES[c])  # @chon
    print("\n".join(out))  # @in


main()
