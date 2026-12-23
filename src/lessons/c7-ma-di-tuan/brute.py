# Vét cạn: quay lui thử 8 hướng theo thứ tự (không dùng Warnsdorff, không dùng lập luận tô màu).
# Chỉ thêm phép cắt ngõ cụt hiển nhiên đúng: một ô trống không kề ô hiện tại mà có 0 ô trống kề
# thì không bao giờ tới được; có từ 2 ô trống như vậy chỉ có 1 lối thì cả hai đều phải là ô cuối: vô lý.
import sys

sys.setrecursionlimit(10000)


def main():
    n, r0, c0 = map(int, sys.stdin.read().split()[:3])
    board = [[0] * n for _ in range(n)]
    moves = [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)]
    nb = [[[(r + dr, c + dc) for dr, dc in moves if 0 <= r + dr < n and 0 <= c + dc < n] for c in range(n)] for r in range(n)]

    def dead(r, c):
        ends = 0
        near = set(nb[r][c])
        for i in range(n):
            for j in range(n):
                if board[i][j] == 0 and (i, j) not in near:
                    k = sum(1 for a, b in nb[i][j] if board[a][b] == 0)
                    if k == 0:
                        return True
                    if k == 1:
                        ends += 1
                        if ends > 1:
                            return True
        return False

    def go(r, c, step):
        board[r][c] = step
        if step == n * n:
            return True
        if not dead(r, c):
            for nr, nc in nb[r][c]:
                if board[nr][nc] == 0 and go(nr, nc, step + 1):
                    return True
        board[r][c] = 0
        return False

    if go(r0 - 1, c0 - 1, 1):
        print("\n".join(" ".join(map(str, row)) for row in board))
    else:
        print(-1)


main()
