# E8. Cái túi có số lượng: loại i có c_i món (khối lượng w_i, giá trị v_i).
# Đủ nhiều để lấp đầy túi -> coi như không giới hạn (duyệt xuôi); còn lại tách 1, 2, 4, ... (duyệt ngược).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("TUISL.INP"):
        sys.stdin = open("TUISL.INP", "r")
        sys.stdout = open("TUISL.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    n, W = int(data[0]), int(data[1])
    dp = [0] * (W + 1)  # dp[j] = giá trị lớn nhất với tổng khối lượng <= j
    for i in range(n):
        w, v, c = (int(x) for x in data[2 + 3 * i : 5 + 3 * i])
        if c * w >= W:
            for j in range(w, W + 1):  # duyệt xuôi: được lấy lại nhiều lần
                if dp[j - w] + v > dp[j]:
                    dp[j] = dp[j - w] + v  # @xuoi
        else:
            k = 1
            while c > 0:
                take = min(k, c)
                c -= take  # @tach
                k *= 2
                pw, pv = take * w, take * v
                if pw > W:
                    continue
                # tương đương duyệt ngược: mọi dp[j - pw] được lấy từ bảng CŨ (lát cắt chụp trước)
                old = dp[: W - pw + 1]
                dp[pw:] = map(max, dp[pw:], [x + pv for x in old])  # @nguoc
    print(dp[W])  # @in-kq


main()
