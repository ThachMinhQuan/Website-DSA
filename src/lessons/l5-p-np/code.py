# L5. Chia quà: chia n món (n ≤ 20) thành hai nhóm sao cho chênh lệch tổng nhỏ nhất. Đây là bài NP-khó:
# chưa ai biết thuật toán đa thức theo n và số chữ số của giá trị. Ta làm hai việc:
#   1) Vét cạn chính xác: liệt kê tổng của mọi tập con chứa món 1 bằng cách "nhân đôi danh sách": O(2^n).
#   2) Tham lam gần đúng: xếp món từ nặng đến nhẹ, món nào cũng bỏ vào nhóm đang nhẹ hơn: O(n log n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("CHIAQUA.INP"):
        sys.stdin = open("CHIAQUA.INP", "r")
        sys.stdout = open("CHIAQUA.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:1 + n]
    total = sum(a)

    # 1) vét cạn: món 1 luôn ở nhóm A (đổi tên hai nhóm không đổi chênh lệch)
    sums = [a[0]]
    for i in range(1, n):
        sums += [s + a[i] for s in sums]  # @nhan-doi
    exact = min(abs(total - 2 * s) for s in sums)  # @chon

    # 2) tham lam
    b = sorted(a, reverse=True)  # @sap-xep
    g1 = g2 = 0
    for x in b:
        if g1 <= g2:
            g1 += x  # @tham
        else:
            g2 += x
    print(exact, abs(g1 - g2))  # @in


main()
