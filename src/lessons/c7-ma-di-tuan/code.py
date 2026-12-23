# C7. Mã đi tuần: quay lui, ưu tiên ô có ít lối đi tiếp nhất (quy tắc Warnsdorff)
import os
import sys

sys.setrecursionlimit(10000)

# 8 nước đi của quân mã, theo một thứ tự cố định (dùng khi hai ô có cùng số lối ra)
DR = [-2, 2, 1, 2, -1, 1, -2, -1]
DC = [-1, 1, -2, -1, 2, 2, 1, -2]


def main():
    # @file-io-begin
    if os.path.exists("MADITUAN.INP"):
        sys.stdin = open("MADITUAN.INP", "r")
        sys.stdout = open("MADITUAN.OUT", "w")
    # @file-io-end
    n, r0, c0 = map(int, sys.stdin.read().split()[:3])
    board = [[0] * n for _ in range(n)]  # 0 = chưa đi, k = ô được đi ở bước thứ k

    def free(r, c):
        return 0 <= r < n and 0 <= c < n and board[r][c] == 0

    def degree(r, c):  # số lối ra của ô (r, c)
        return sum(1 for d in range(8) if free(r + DR[d], c + DC[d]))

    def go(r, c, step):
        board[r][c] = step  # @dat
        if step == n * n:
            return True  # @xong
        cand = []
        for d in range(8):
            nr, nc = r + DR[d], c + DC[d]
            if free(nr, nc):
                cand.append((degree(nr, nc), d, nr, nc))  # @ung-vien
        cand.sort()  # Warnsdorff: ít lối ra nhất trước, hòa thì theo hướng
        for _, _, nr, nc in cand:
            if go(nr, nc, step + 1):  # @thu
                return True
        board[r][c] = 0  # @quay-lui
        return False

    # n lẻ: hành trình phải bắt đầu ở ô cùng màu (1,1), tức r + c chẵn
    if n % 2 == 1 and (r0 + c0) % 2 == 1:
        print(-1)  # @to-mau
    elif go(r0 - 1, c0 - 1, 1):
        print("\n".join(" ".join(map(str, row)) for row in board))  # @in-kq
    else:
        print(-1)  # @khong-co


main()
