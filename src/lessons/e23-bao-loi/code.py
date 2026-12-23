# E23. Chia n gói thành các chuyến liên tiếp, chuyến có tổng S tốn S^2 + C.
# dp[i] = min_{j<i} dp[j] + (P[i] - P[j])^2 + C = P[i]^2 + C + min_j ( -2P[j] * P[i] + dp[j] + P[j]^2 ).
# Mỗi j là một đường thẳng y = m*x + b với m = -2P[j], b = dp[j] + P[j]^2; cần min các đường tại x = P[i].
# Hệ số góc giảm dần, x tăng dần (a_i >= 1): giữ bao dưới trong deque, mỗi đường vào/ra một lần, O(n).
import os
import sys
from collections import deque


def useless(l1, l2, l3):
    # l2 thừa nếu giao điểm l1, l3 nằm bên trái (hoặc trùng) giao điểm l1, l2
    return (l3[1] - l1[1]) * (l1[0] - l2[0]) <= (l2[1] - l1[1]) * (l1[0] - l3[0])


def main():
    # @file-io-begin
    if os.path.exists("CHUYENHANG.INP"):
        sys.stdin = open("CHUYENHANG.INP", "r")
        sys.stdout = open("CHUYENHANG.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, C = int(data[0]), int(data[1])
    P = [0] * (n + 1)
    for i in range(1, n + 1):
        P[i] = P[i - 1] + int(data[1 + i])
    dp = [0] * (n + 1)
    hull = deque([(0, 0)])  # j = 0: m = 0, b = 0; mỗi đường là (m, b)
    for i in range(1, n + 1):
        x = P[i]
        # x chỉ tăng: đường ở đầu đã bị đường kế tiếp vượt thì bỏ hẳn
        while len(hull) >= 2 and hull[1][0] * x + hull[1][1] <= hull[0][0] * x + hull[0][1]: hull.popleft()  # @bo-dau
        dp[i] = hull[0][0] * x + hull[0][1] + x * x + C  # @tinh
        add = (-2 * x, dp[i] + x * x)
        # đường mới có hệ số góc nhỏ nhất: bỏ các đường ở cuối không còn nằm trên bao dưới
        while len(hull) >= 2 and useless(hull[-2], hull[-1], add): hull.pop()  # @bo-cuoi
        hull.append(add)  # @them
    print(dp[n])  # @in-kq


main()
