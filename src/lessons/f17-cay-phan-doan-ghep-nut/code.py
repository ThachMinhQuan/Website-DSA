# F17. Sổ lãi lỗ: sửa lãi một ngày, hỏi tổng lớn nhất của một chuỗi ngày liên tiếp nằm trong [l, r].
# Mỗi nút cây phân đoạn giữ 4 số của đoạn nó quản lý: tổng, tiền tố lớn nhất, hậu tố lớn nhất, đoạn con
# lớn nhất. Hai nút liền nhau ghép được trong O(1), nên mọi thao tác O(log n).
# Cây dựng từ dưới lên: size là lũy thừa của 2, lá của ngày i là size + i - 1, nút k có con 2k và 2k + 1.
import os
import sys

NEG = -10**18                     # "âm vô cùng"
EMPTY = (0, NEG, NEG, NEG)        # đoạn rỗng: (tổng, tiền tố, hậu tố, tốt nhất)


# A nằm ngay bên trái B
def merge(A, B):
    return (A[0] + B[0], max(A[1], A[0] + B[1]), max(B[2], B[0] + A[2]),
            max(A[3], B[3], A[2] + B[1]))  # @ghep


def main():
    # @file-io-begin
    if os.path.exists("LAILO.INP"):
        sys.stdin = open("LAILO.INP", "r")
        sys.stdout = open("LAILO.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    size = 1
    while size < n:
        size *= 2
    t = [EMPTY] * (2 * size)
    for i in range(n):
        x = data[2 + i]
        t[size + i] = (x, x, x, x)
    for k in range(size - 1, 0, -1): t[k] = merge(t[2 * k], t[2 * k + 1])  # @dung
    out = []
    p = 2 + n
    for _ in range(q):
        typ, u, v = data[p], data[p + 1], data[p + 2]
        p += 3
        if typ == 1:
            k = size + u - 1
            t[k] = (v, v, v, v)  # @gan
            k >>= 1
            while k >= 1: t[k] = merge(t[2 * k], t[2 * k + 1]); k >>= 1  # @len
        else:
            # L gom các nút từ biên trái vào, R gom từ biên phải vào; giữ đúng thứ tự trái-phải
            L = R = EMPTY
            a, b = size + u - 1, size + v
            while a < b:
                if a & 1: L = merge(L, t[a]); a += 1  # @lay-trai
                if b & 1: b -= 1; R = merge(t[b], R)  # @lay-phai
                a >>= 1
                b >>= 1
            out.append(merge(L, R)[3])  # @hoi
    print("\n".join(map(str, out)))


main()
