# E27. Quầy hàng: n vị trí dọc phố, mở quầy ở vị trí i được lợi a[i] ≥ 0; mở không quá K quầy,
# không hai quầy kề nhau. Tìm tổng lợi lớn nhất.
# QHĐ thẳng theo số quầy là O(n·K). Gọi f(k) = lợi lớn nhất khi mở đúng k quầy: f lõm (độ dốc giảm dần).
# Aliens: bỏ ràng buộc số quầy, thay bằng "phí" λ mỗi quầy. Với λ cố định, QHĐ O(n) cho
# g(λ) = max (tổng − λ·số quầy) và c(λ) = số quầy ít nhất đạt max. λ càng lớn mở càng ít quầy.
# Chặt nhị phân λ nhỏ nhất có c(λ) ≤ K; đáp án = g(λ) + λ·K. Tổng O(n log A).
import os
import sys


def solve(a, lam):
    # f0: tiền tố với vị trí cuối không mở, f1: vị trí cuối có mở; mỗi trạng thái (giá trị, số quầy)
    v0, c0 = 0, 0
    v1, c1 = -(1 << 62), 0
    for x in a:
        ov, oc = v0 + x - lam, c0 + 1  # @qhd
        if v1 > v0 or (v1 == v0 and c1 < c0):  # hoà thì lấy ít quầy hơn
            v0, c0 = v1, c1
        v1, c1 = ov, oc
    if v1 > v0 or (v1 == v0 and c1 < c0):
        return v1, c1
    return v0, c0


def main():
    # @file-io-begin
    if os.path.exists("QUAYHANG.INP"):
        sys.stdin = open("QUAYHANG.INP", "r")
        sys.stdout = open("QUAYHANG.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, K = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    lo, hi = 0, max(a) + 1  # với λ = hi không mở quầy nào
    while lo < hi:
        mid = (lo + hi) // 2
        if solve(a, mid)[1] <= K:
            hi = mid  # @chat
        else:
            lo = mid + 1
    g, _ = solve(a, lo)
    print(g + lo * K)  # @in


main()
