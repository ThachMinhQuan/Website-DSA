# K12. Vùng an toàn: bản đồ là hình vuông |x|, |y| ≤ L. Có n đường thẳng có hướng, mỗi đường cho phép phần bên trái.
# Miền an toàn = giao mọi nửa mặt phẳng và hình vuông. In số cạnh của miền (0 nếu diện tích bằng 0),
# rồi chỉ số đường chứa từng cạnh theo chiều ngược kim đồng hồ, bắt đầu từ chỉ số nhỏ nhất. Bốn cạnh bản đồ có chỉ số
# n+1 (phải), n+2 (trên), n+3 (trái), n+4 (dưới). Nhiều đường cùng chứa một cạnh thì lấy chỉ số nhỏ nhất.
# Thuật toán: sắp theo góc, giữ đường chặt nhất mỗi hướng, duyệt với hàng đợi hai đầu, bỏ đường mà đỉnh cuối không nằm
# hẳn bên trái đường mới. Đỉnh giao lưu dạng (X/D, Y/D) nguyên nên mọi phép so sánh chính xác. O(n log n).
import os
import sys
from functools import cmp_to_key


def half(h):
    return 1 if h[3] < 0 or (h[3] == 0 and h[2] < 0) else 0


def compare(a, b):  # theo góc; cùng hướng thì đường chặt hơn trước
    if half(a) != half(b):
        return half(a) - half(b)
    c = a[2] * b[3] - a[3] * b[2]
    if c != 0:
        return -1 if c > 0 else 1
    r = b[2] * (a[1] - b[1]) - b[3] * (a[0] - b[0])  # A_a bên trái đường b: a chặt hơn
    if r != 0:
        return -1 if r > 0 else 1
    return a[4] - b[4]


def inter(a, b):  # giao điểm (X/D, Y/D) với D > 0
    den = a[2] * b[3] - a[3] * b[2]
    num = (b[0] - a[0]) * b[3] - (b[1] - a[1]) * b[2]
    X, Y = a[0] * den + a[2] * num, a[1] * den + a[3] * num
    return (-X, -Y, -den) if den < 0 else (X, Y, den)


def inside(h, q):  # q nằm hẳn bên trái h
    return h[2] * (q[1] - h[1] * q[2]) - h[3] * (q[0] - h[0] * q[2]) > 0


def main():
    # @file-io-begin
    if os.path.exists("ANTOAN.INP"):
        sys.stdin = open("ANTOAN.INP", "r")
        sys.stdout = open("ANTOAN.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, L = data[0], data[1]
    h = []
    for i in range(n):
        x1, y1, x2, y2 = data[2 + 4 * i: 6 + 4 * i]
        h.append((x1, y1, x2 - x1, y2 - y1, i + 1))
    h += [(L, -L, 0, 2 * L, n + 1), (L, L, -2 * L, 0, n + 2), (-L, L, 0, -2 * L, n + 3), (-L, -L, 2 * L, 0, n + 4)]
    h.sort(key=cmp_to_key(compare))  # @sap-xep
    u = []  # mỗi hướng giữ đường đứng đầu (chặt nhất)
    for x in h:
        if not u or half(u[-1]) != half(x) or u[-1][2] * x[3] - u[-1][3] * x[2] != 0:
            u.append(x)
    dq = [None] * len(u)
    f = b = 0
    empty = False
    for x in u:
        while b - f >= 2 and not inside(x, inter(dq[b - 2], dq[b - 1])):
            b -= 1  # @bo-cuoi
        while b - f >= 2 and not inside(x, inter(dq[f], dq[f + 1])):
            f += 1  # @bo-dau
        if b - f >= 1 and dq[b - 1][2] * x[3] - dq[b - 1][3] * x[2] == 0:  # song song ngược chiều kề nhau: miền rỗng
            empty = True
            break
        dq[b] = x  # @them
        b += 1
    if not empty:
        while b - f >= 3 and not inside(dq[f], inter(dq[b - 2], dq[b - 1])):
            b -= 1  # @don
        while b - f >= 3 and not inside(dq[b - 1], inter(dq[f], dq[f + 1])):
            f += 1
    if empty or b - f < 3:
        print(0)  # @in
        return
    ids = [dq[i][4] for i in range(f, b)]
    k = ids.index(min(ids))
    ids = ids[k:] + ids[:k]
    print(len(ids))
    print(" ".join(map(str, ids)))


main()
