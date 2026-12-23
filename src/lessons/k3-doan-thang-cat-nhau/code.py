# K3. Giao lộ: với mỗi cặp đoạn AB, CD, phân loại KHONG (không chung điểm), CAT (cắt nhau tại điểm trong của cả hai),
# CHAM (chung đúng một điểm, là đầu mút của ít nhất một đoạn), CHONG (chồng lên nhau một đoạn có độ dài dương).
# Bốn phép xét hướng: A, B ở hai phía CD và C, D ở hai phía AB thì cắt. Còn lại xét thẳng hàng và đầu mút.
import os
import sys


def ccw(a, b, c):
    v = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    return (v > 0) - (v < 0)


def on_seg(p, a, b):
    # p đã thẳng hàng với a, b: nằm trên đoạn khi nằm trong hình chữ nhật bao
    return min(a[0], b[0]) <= p[0] <= max(a[0], b[0]) and min(a[1], b[1]) <= p[1] <= max(a[1], b[1])


def classify(A, B, C, D):
    d1, d2, d3, d4 = ccw(C, D, A), ccw(C, D, B), ccw(A, B, C), ccw(A, B, D)  # @ccw
    if d1 * d2 < 0 and d3 * d4 < 0:
        return "CAT"  # @cat
    if d1 == 0 and d2 == 0:  # @thang-hang
        A, B = min(A, B), max(A, B)  # so sánh bộ (x, y) theo thứ tự từ điển
        C, D = min(C, D), max(C, D)
        lo, hi = max(A, C), min(B, D)
        if lo < hi:
            return "CHONG"
        return "CHAM" if lo == hi else "KHONG"
    if (d1 == 0 and on_seg(A, C, D)) or (d2 == 0 and on_seg(B, C, D)) or \
            (d3 == 0 and on_seg(C, A, B)) or (d4 == 0 and on_seg(D, A, B)):  # @cham
        return "CHAM"
    return "KHONG"


def main():
    # @file-io-begin
    if os.path.exists("GIAOLO.INP"):
        sys.stdin = open("GIAOLO.INP", "r")
        sys.stdout = open("GIAOLO.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    q = data[0]
    out = []
    for k in range(q):
        v = data[1 + 8 * k: 9 + 8 * k]
        out.append(classify((v[0], v[1]), (v[2], v[3]), (v[4], v[5]), (v[6], v[7])))  # @in
    print("\n".join(out))


main()
