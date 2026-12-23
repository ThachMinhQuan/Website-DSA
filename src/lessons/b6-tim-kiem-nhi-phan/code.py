# B6. Tìm kiếm tuần tự, tìm kiếm nhị phân: cận dưới, cận trên
import os
import sys


# Tìm kiếm tuần tự: vị trí đầu tiên có a[i] >= x, O(n) mỗi lần.
def linear_search(a, x):
    n = len(a)
    for i in range(n):                    # @tt-duyet
        if a[i] >= x: return i            # @tt-so-sanh
    return n                              # @tt-khong-thay


# Cận dưới: vị trí đầu tiên có a[i] >= x; trả về n nếu không có.
# Bất biến: a[0..lo-1] < x và a[hi..n-1] >= x.
def lower_bound(a, x):
    lo, hi = 0, len(a)                    # @khoi-tao
    while lo < hi:                        # @vong-lap
        mid = (lo + hi) // 2              # @giua
        if a[mid] < x:                    # @so-sanh
            lo = mid + 1                  # @lo-tang
        else:
            hi = mid                      # @hi-giam
    return lo                             # @tra-ve


# Cận trên: vị trí đầu tiên có a[i] > x.
# Bất biến: a[0..lo-1] <= x và a[hi..n-1] > x.
def upper_bound(a, x):
    lo, hi = 0, len(a)                    # @ub-khoi-tao
    while lo < hi:                        # @ub-vong-lap
        mid = (lo + hi) // 2              # @ub-giua
        if a[mid] <= x:                   # @ub-so-sanh
            lo = mid + 1                  # @ub-lo-tang
        else:
            hi = mid                      # @ub-hi-giam
    return lo                             # @ub-tra-ve


def main():
    # @file-io-begin
    if os.path.exists("TIMKIEM.INP"):
        sys.stdin = open("TIMKIEM.INP", "r")
        sys.stdout = open("TIMKIEM.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        pos = lower_bound(a, x)           # @main-lb
        cnt = upper_bound(a, x) - pos     # @main-dem
        out.append(f"{pos + 1} {cnt}")    # đề đánh số từ 1
    sys.stdout.write("\n".join(out) + "\n")


main()
