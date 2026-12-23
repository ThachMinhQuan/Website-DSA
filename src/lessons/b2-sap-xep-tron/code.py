# B2. Sắp xếp trộn và đếm nghịch thế trong O(n log n)
import os
import sys


def merge_count(a, tmp, l, r):
    # Sắp a[l..r) và trả về số nghịch thế bên trong đoạn đó
    if r - l <= 1:
        return 0                                       # @co-so
    m = (l + r) // 2
    inv = merge_count(a, tmp, l, m) + merge_count(a, tmp, m, r)  # @chia
    i, j, k = l, m, l
    while i < m and j < r:
        if a[i] <= a[j]:
            tmp[k] = a[i]                              # @lay-trai
            i += 1
        else:
            inv += m - i  # a[j] nhỏ hơn mọi phần tử còn lại a[i..m)  # @lay-phai
            tmp[k] = a[j]
            j += 1
        k += 1
    tmp[k:k + m - i] = a[i:m]                          # @het-phai
    k += m - i
    tmp[k:k + r - j] = a[j:r]                          # @het-trai
    a[l:r] = tmp[l:r]                                  # @chep-lai
    return inv


def main():
    # @file-io-begin
    if os.path.exists("NGHICHTHE.INP"):
        sys.stdin = open("NGHICHTHE.INP", "r")
        sys.stdout = open("NGHICHTHE.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    print(merge_count(a, [0] * n, 0, n))               # @in-kq


main()
