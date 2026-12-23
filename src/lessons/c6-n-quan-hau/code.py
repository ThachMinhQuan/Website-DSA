# C6. N quân hậu trên bàn cờ có ô cấm
import os
import sys

# Độ sâu đệ quy tối đa là n + 1 <= 13, thấp hơn nhiều giới hạn mặc định 1000.


def solve(n, board):
    pos = [-1] * n                       # pos[r] = cột đặt hậu ở hàng r
    used_col = [False] * n
    used_d1 = [False] * (2 * n - 1)      # đường chéo chính: r - c + n - 1
    used_d2 = [False] * (2 * n - 1)      # đường chéo phụ: r + c
    cnt = 0
    first_sol = []

    def try_row(r):                                                   # @vao
        nonlocal cnt, first_sol
        if r == n:                                                    # @du-n-hau
            cnt += 1                                                  # @dem
            if not first_sol: first_sol = pos[:]                      # @dem
            return
        for c in range(n):                                            # @thu-cot
            if board[r][c] == '#': continue                           # @o-cam
            if used_col[c] or used_d1[r - c + n - 1] or used_d2[r + c]: continue  # @bi-khong-che
            pos[r] = c                                                # @dat
            used_col[c] = True                                        # @dat
            used_d1[r - c + n - 1] = True                             # @dat
            used_d2[r + c] = True                                     # @dat
            try_row(r + 1)                                            # @goi-de-quy
            used_col[c] = False                                       # @go-bo
            used_d1[r - c + n - 1] = False                            # @go-bo
            used_d2[r + c] = False                                    # @go-bo

    try_row(0)
    return cnt, first_sol


def main():
    # @file-io-begin
    if os.path.exists("HAU.INP"):
        sys.stdin = open("HAU.INP", "r")
        sys.stdout = open("HAU.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    n = int(data[0])
    board = data[1:1 + n]
    cnt, first_sol = solve(n, board)
    out = [str(cnt)]                                                  # @in-kq
    if cnt > 0:
        out.append(" ".join(str(c + 1) for c in first_sol))
    sys.stdout.write("\n".join(out) + "\n")


main()
