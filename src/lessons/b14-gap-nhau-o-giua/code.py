# B14. Gặp nhau ở giữa: đếm tập con có tổng ≤ S với n ≤ 36 (2^36 quá nhiều để duyệt hết)
import os
import sys


def subset_sums(v):
    # mọi tổng tập con của v, sinh bằng cách nhân đôi: mỗi phần tử x thêm bản sao "đã cộng x"
    s = [0]
    for x in v:
        s += [t + x for t in s]  # @sinh
    return s


def main():
    # @file-io-begin
    if os.path.exists("CHIADOI.INP"):
        sys.stdin = open("CHIADOI.INP", "r")
        sys.stdout = open("CHIADOI.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, S = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    half = n // 2
    A = subset_sums(a[:half])
    B = subset_sums(a[half:])
    A.sort()  # @sap-xep
    B.sort()
    # hai con trỏ: A tăng dần thì số tổng bên phải ghép được (<= S - A[i]) chỉ giảm
    count = 0
    j = len(B)
    for x in A:
        while j > 0 and x + B[j - 1] > S:  # @lui-j
            j -= 1
        count += j  # @ghep
    print(count)  # @in-kq


main()
