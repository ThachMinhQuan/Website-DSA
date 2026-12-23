# C13. N quân hậu với n lớn bằng tìm kiếm cục bộ (leo đồi "ít xung đột nhất", min-conflicts)
# Bắt đầu từ một hoán vị ngẫu nhiên. Lặp: chọn ngẫu nhiên một hậu bị tấn công, dời nó trong hàng
# tới cột ít xung đột nhất (hòa thì chọn ngẫu nhiên). Bí quá thì làm lại.
import os
import sys

state = [2463534242]


def rnd(k):  # xorshift32: số giả ngẫu nhiên trong [0, k), giống hệt bản C++
    x = state[0]
    x ^= (x << 13) & 0xFFFFFFFF
    x ^= x >> 17
    x ^= (x << 5) & 0xFFFFFFFF
    state[0] = x
    return x % k


def main():
    # @file-io-begin
    if os.path.exists("HAUNGAU.INP"):
        sys.stdin = open("HAUNGAU.INP", "r")
        sys.stdout = open("HAUNGAU.OUT", "w")
    # @file-io-end
    n = int(sys.stdin.read().split()[0])
    if n in (2, 3):
        print(-1)
        return
    col = list(range(n))
    col_cnt = [0] * n
    d1 = [0] * (2 * n)  # đường chéo r + c
    d2 = [0] * (2 * n)  # đường chéo r − c + n − 1

    def random_start():
        for i in range(n):
            col_cnt[i] = 0
            col[i] = i
        for i in range(2 * n):
            d1[i] = d2[i] = 0
        for i in range(n - 1, 0, -1):  # trộn Fisher–Yates
            j = rnd(i + 1)
            col[i], col[j] = col[j], col[i]
        for r in range(n):
            c = col[r]
            col_cnt[c] += 1
            d1[r + c] += 1
            d2[r - c + n - 1] += 1  # @khoi-tao

    random_start()
    steps = 0
    while True:
        bad = [r for r in range(n) if col_cnt[col[r]] + d1[r + col[r]] + d2[r - col[r] + n - 1] > 3]
        if not bad:
            break  # @xong
        steps += 1
        if steps > 50 * n + 100:  # mắc kẹt quá lâu: làm lại
            random_start()  # @lam-lai
            steps = 0
            continue
        r = bad[rnd(len(bad))]  # @chon-hau
        c = col[r]
        col_cnt[c] -= 1  # nhấc hậu lên rồi tìm chỗ tốt nhất trong hàng
        d1[r + c] -= 1
        d2[r - c + n - 1] -= 1
        best, choice, ties = 1 << 30, c, 0
        base = r + n - 1
        for c in range(n):
            v = col_cnt[c] + d1[r + c] + d2[base - c]
            if v < best:
                best, choice, ties = v, c, 1
            elif v == best:
                ties += 1
                if rnd(ties) == 0:  # hòa: chọn đều ngẫu nhiên
                    choice = c
        col[r] = choice
        col_cnt[choice] += 1
        d1[r + choice] += 1
        d2[r - choice + n - 1] += 1  # @doi-cho
    print(*[c + 1 for c in col])  # @in-kq


main()
