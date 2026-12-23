# C8. Sudoku: quay lui, mỗi lần điền ô có ít ứng viên nhất; hàng/cột/khối lưu bằng bitmask
import os
import sys

sys.setrecursionlimit(10000)


def main():
    # @file-io-begin
    if os.path.exists("SUDOKU.INP"):
        sys.stdin = open("SUDOKU.INP", "r")
        sys.stdout = open("SUDOKU.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    n = int(data[0])
    b = 2 if n == 4 else 3  # khối b × b
    g = [[0] * n for _ in range(n)]
    row_m = [0] * n  # bit v bật = số v đã có trong hàng/cột/khối
    col_m = [0] * n
    box_m = [0] * n
    box_of = [[(r // b) * b + c // b for c in range(n)] for r in range(n)]
    full = ((1 << (n + 1)) - 1) & ~1  # các bit 1..n

    def toggle(r, c, v):
        bit = 1 << v
        row_m[r] ^= bit
        col_m[c] ^= bit
        box_m[box_of[r][c]] ^= bit

    def solve():
        br = bc = -1
        best = n + 1
        best_mask = 0
        for r in range(n):
            for c in range(n):
                if g[r][c] == 0:
                    m = full & ~(row_m[r] | col_m[c] | box_m[box_of[r][c]])  # số còn điền được
                    k = bin(m).count("1")
                    if k < best:
                        best, br, bc, best_mask = k, r, c, m  # @chon-o
        if br < 0:
            return True  # @xong
        for v in range(1, n + 1):
            if best_mask >> v & 1:
                g[br][bc] = v  # @dat
                toggle(br, bc, v)
                if solve():
                    return True
                g[br][bc] = 0  # @go
                toggle(br, bc, v)
        return False  # @quay-lui

    ok = True
    for r in range(n):
        for c in range(n):
            v = int(data[1 + r * n + c])
            if v == 0:
                continue
            if (row_m[r] | col_m[c] | box_m[box_of[r][c]]) >> v & 1:
                ok = False  # @mau-thuan
            else:
                g[r][c] = v
                toggle(r, c, v)
    if ok and solve():
        print("\n".join(" ".join(map(str, row)) for row in g))  # @in-kq
    else:
        print(-1)  # @khong-co


main()
