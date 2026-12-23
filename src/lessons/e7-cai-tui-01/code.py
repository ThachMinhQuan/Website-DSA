# E7. Cái túi 0/1: bảng hai chiều có truy vết, và bản một chiều duyệt ngược
import os
import sys


# Bản một chiều: chỉ tính giá trị lớn nhất, bộ nhớ O(W).
def best_1d(n, W, w, v):
    f = [0] * (W + 1)                                             # @1d-khoi-tao
    for i in range(1, n + 1):                                     # @1d-vat
        for j in range(W, w[i] - 1, -1):                          # @1d-duyet-nguoc
            f[j] = max(f[j], f[j - w[i]] + v[i])                  # @1d-cap-nhat
    return f[W]                                                   # @1d-tra-ve


def main():
    # @file-io-begin
    if os.path.exists("TUI.INP"):
        sys.stdin = open("TUI.INP", "r")
        sys.stdout = open("TUI.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, W = int(data[0]), int(data[1])
    w = [0] * (n + 1)
    v = [0] * (n + 1)          # số nguyên Python không tràn, không cần lo kiểu dữ liệu
    for i in range(1, n + 1):
        w[i] = int(data[2 * i])
        v[i] = int(data[2 * i + 1])

    # dp[i][j]: giá trị lớn nhất khi chỉ dùng các vật 1..i và tổng khối lượng không quá j
    dp = [[0] * (W + 1) for _ in range(n + 1)]                    # @khoi-tao
    for i in range(1, n + 1):                                     # @vat
        for j in range(W + 1):                                    # @suc-chua
            dp[i][j] = dp[i - 1][j]                               # @khong-chon
            if j >= w[i] and dp[i - 1][j - w[i]] + v[i] > dp[i][j]:  # @thu-chon
                dp[i][j] = dp[i - 1][j - w[i]] + v[i]             # @chon

    # Truy vết từ ô (n, W) ngược lên hàng 0
    chosen = []
    j = W                                                         # @truy-vet
    for i in range(n, 0, -1):                                     # @truy-vet
        if dp[i][j] != dp[i - 1][j]:                              # @tv-so-sanh
            chosen.append(i)                                      # @tv-chon
            j -= w[i]                                             # @tv-chon
    chosen.reverse()

    # Dòng 1 in bằng bản một chiều: phải trùng với dp[n][W]
    out = [str(best_1d(n, W, w, v))]                              # @in-kq
    out.append(" ".join(map(str, [len(chosen)] + chosen)))        # @in-kq
    sys.stdout.write("\n".join(out) + "\n")


main()
