# B3. Sắp xếp nhanh (phân hoạch Hoare, chốt ở giữa) và tìm phần tử nhỏ thứ k (quickselect)
import os
import sys


def partition(a, l, r):
    # Phân hoạch a[l..r] quanh giá trị chốt p. Kết thúc: a[l..j] <= p, a[i..r] >= p, j < i.
    p = a[l + (r - l) // 2]                    # @chon-chot
    i, j = l, r
    while i <= j:
        while a[i] < p:
            i += 1                             # @tien-i
        while a[j] > p:
            j -= 1                             # @lui-j
        if i <= j:
            a[i], a[j] = a[j], a[i]            # @doi
            i += 1
            j -= 1
    return i, j                                # @chia-xong


def quick_sort(a, l, r):
    if l >= r:
        return                                 # @qs-dung
    i, j = partition(a, l, r)
    quick_sort(a, l, j)                        # @qs-de-quy
    quick_sort(a, i, r)


def kth(a, k):
    # Phần tử ở vị trí k (đếm từ 0) nếu sắp tăng dần: chỉ đi tiếp vào phía chứa k
    a = a[:]
    l, r = 0, len(a) - 1
    while l < r:
        i, j = partition(a, l, r)
        if k <= j:
            r = j                              # @k-thu-hep
        elif k >= i:
            l = i
        else:
            return a[k]                        # @k-giua
    return a[l]                                # @k-tra-ve


def main():
    # @file-io-begin
    if os.path.exists("SAPNHANH.INP"):
        sys.stdin = open("SAPNHANH.INP", "r")
        sys.stdout = open("SAPNHANH.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    kth_value = kth(a, k - 1)
    quick_sort(a, 0, n - 1)
    print(" ".join(map(str, a)))
    print(kth_value)                           # @in-kq


main()
