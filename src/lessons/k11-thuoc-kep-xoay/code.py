# K11. Cáp treo: n trụ (có thể trùng). Cần biết bình phương khoảng cách lớn nhất giữa hai trụ.
# Cặp xa nhất luôn là hai đỉnh của bao lồi. Thước kẹp xoay: với mỗi cạnh h[i]h[i+1] của bao (ngược chiều kim đồng hồ),
# đẩy con trỏ j tới đỉnh xa cạnh đó nhất (diện tích tam giác còn tăng thì còn đẩy). h[j] là "điểm đối" của cạnh;
# cặp xa nhất nằm trong các cặp (h[i], h[j]), (h[i+1], h[j]). j chỉ đi một vòng nên phần này O(h).
import os
import sys


def cross(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])


def d2(a, b):
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2


def main():
    # @file-io-begin
    if os.path.exists("CAPTREO.INP"):
        sys.stdin = open("CAPTREO.INP", "r")
        sys.stdout = open("CAPTREO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = sorted(set(zip(map(int, data[1:2 * n + 1:2]), map(int, data[2:2 * n + 2:2]))))
    if len(p) == 1:  # bao lồi bằng chuỗi đơn điệu (K7)
        h = p
    else:
        h = []
        for _ in range(2):
            start = len(h)
            for q in p:
                while len(h) >= start + 2 and cross(h[-2], h[-1], q) <= 0:
                    h.pop()
                h.append(q)
            h.pop()
            p.reverse()
    m = len(h)  # @bao
    best = 0
    if m == 2:
        best = d2(h[0], h[1])
    elif m >= 3:
        j = 1
        for i in range(m):
            ni = (i + 1) % m
            while cross(h[i], h[ni], h[(j + 1) % m]) > cross(h[i], h[ni], h[j]):
                j = (j + 1) % m  # @xoay
            best = max(best, d2(h[i], h[j]), d2(h[ni], h[j]))  # @doi
    print(best)  # @in


main()
