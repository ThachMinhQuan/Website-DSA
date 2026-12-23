# E22. Nhảy đá: dp[i] = a[i] + max(dp[i-k..i-1]). Cửa sổ k ô trượt sang phải, giữ max bằng deque đơn điệu.
# Deque chứa chỉ số, dp giảm dần từ đầu tới cuối: đầu deque luôn là max của cửa sổ. Mỗi chỉ số vào/ra một lần: O(n).
import os
import sys
from collections import deque


def main():
    # @file-io-begin
    if os.path.exists("NHAYDA.INP"):
        sys.stdin = open("NHAYDA.INP", "r")
        sys.stdout = open("NHAYDA.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2 : 2 + n]]
    dp = [0] * n
    dp[0] = a[0]
    dq = deque([0])
    for i in range(1, n):
        # đầu deque đã ra khỏi cửa sổ [i-k, i-1]
        while dq[0] < i - k: dq.popleft()  # @bo-dau
        dp[i] = a[i] + dp[dq[0]]  # @tinh
        # ứng viên cũ hơn và không tốt hơn dp[i] sẽ không bao giờ là max nữa
        while dq and dp[dq[-1]] <= dp[i]: dq.pop()  # @bo-cuoi
        dq.append(i)  # @them
    print(dp[n - 1])  # @in-kq


main()
