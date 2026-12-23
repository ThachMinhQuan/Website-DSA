# E11. Xâu s: (1) xâu con (liên tiếp) đối xứng dài nhất, lấy cái trái nhất;
#            (2) độ dài dãy con (không cần liên tiếp) đối xứng dài nhất.
# Cả hai đều tính trên đoạn s[l..r] từ đoạn ngắn hơn: l giảm dần, r tăng dần.
# Hàng l chỉ cần hàng l + 1, nên giữ hai hàng (prev, cur) thay cho cả bảng.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("DOIXUNG.INP"):
        sys.stdin = open("DOIXUNG.INP", "r")
        sys.stdout = open("DOIXUNG.OUT", "w")
    # @file-io-end
    s = sys.stdin.readline().strip()
    n = len(s)
    prev_pal = [False] * n
    prev_f = [0] * n
    best_len, best_l = 1, 0
    for l in range(n - 1, -1, -1):
        cur_pal = [False] * n
        cur_f = [0] * n
        cur_pal[l] = True
        cur_f[l] = 1  # @mot
        c = s[l]
        for r in range(l + 1, n):
            if c == s[r]:
                p = r - l < 2 or prev_pal[r - 1]
                cur_pal[r] = p  # @xau-con
                if p and r - l + 1 >= best_len:
                    best_len, best_l = r - l + 1, l
                cur_f[r] = prev_f[r - 1] + 2  # @khop
            else:
                a, b = prev_f[r], cur_f[r - 1]
                cur_f[r] = a if a > b else b  # @bo
        prev_pal, prev_f = cur_pal, cur_f
    print(s[best_l : best_l + best_len])
    print(prev_f[n - 1])  # @in-kq


main()
