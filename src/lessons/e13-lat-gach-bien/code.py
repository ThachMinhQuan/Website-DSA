# E13. Đếm số cách lát kín các ô trống của bảng m x n bằng gạch 1 x 2 (ô '#' bị cấm), modulo 1e9 + 7.
# Duyệt từng ô theo cột (trên xuống, trái sang). mask có m bit là đường biên:
#   bit của hàng < r nói về ô ở cột c + 1, bit của hàng >= r nói về ô ở cột c; bit = 1 nghĩa là ô đó đã bị gạch phủ.
import os
import sys

MOD = 1000000007


def main():
    # @file-io-begin
    if os.path.exists("LATGACH.INP"):
        sys.stdin = open("LATGACH.INP", "r")
        sys.stdout = open("LATGACH.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    m, n = int(data[0]), int(data[1])
    g = data[2 : 2 + m]
    S = 1 << m
    dp = [0] * S
    dp[0] = 1
    for c in range(n):
        for r in range(m):
            nd = [0] * S
            bit = 1 << r
            blocked = g[r][c] == "#"
            can_h = c + 1 < n and g[r][c + 1] == "."
            can_v = r + 1 < m and g[r + 1][c] == "."
            low = bit << 1
            for mask in range(S):
                v = dp[mask]
                if not v:
                    continue
                if blocked:
                    if not mask & bit:
                        nd[mask] = (nd[mask] + v) % MOD  # @chan
                elif mask & bit:
                    nd[mask ^ bit] = (nd[mask ^ bit] + v) % MOD  # @da-phu
                else:
                    if can_h:
                        nd[mask | bit] = (nd[mask | bit] + v) % MOD  # @ngang
                    if can_v and not mask & low:
                        nd[mask | low] = (nd[mask | low] + v) % MOD  # @doc
            dp = nd
    print(dp[0])  # @in-kq


main()
