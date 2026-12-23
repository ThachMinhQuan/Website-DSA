# B1. Ba cách sắp xếp O(n^2): nổi bọt, chọn, chèn; đếm số lần đổi chỗ của nổi bọt và chọn
import os
import sys


def bubble_sort(a):
    # Nổi bọt: mỗi lượt đẩy phần tử lớn nhất của phần chưa sắp về cuối
    n = len(a)
    swaps = 0
    for i in range(n - 1):                       # @b-vong
        swapped = False
        for j in range(n - 1 - i):
            if a[j] > a[j + 1]:                  # @b-so-sanh
                a[j], a[j + 1] = a[j + 1], a[j]  # @b-doi
                swaps += 1
                swapped = True
        if not swapped:
            break                                # @b-som
    return swaps


def selection_sort(a):
    # Chọn: mỗi lượt tìm phần tử nhỏ nhất của phần chưa sắp, đổi về đầu phần đó
    n = len(a)
    swaps = 0
    for i in range(n - 1):                       # @s-vong
        best = i
        for j in range(i + 1, n):
            if a[j] < a[best]:
                best = j                         # @s-tim
        if best != i:
            a[i], a[best] = a[best], a[i]        # @s-doi
            swaps += 1
    return swaps


def insertion_sort(a):
    # Chèn: lấy a[i], dời các phần tử lớn hơn sang phải một ô rồi đặt a[i] vào chỗ trống
    for i in range(1, len(a)):
        key = a[i]                               # @i-lay
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]                      # @i-dich
            j -= 1
        a[j + 1] = key                           # @i-dat


def main():
    # @file-io-begin
    if os.path.exists("SAPXEP.INP"):
        sys.stdin = open("SAPXEP.INP", "r")
        sys.stdout = open("SAPXEP.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    bubble_swaps = bubble_sort(a[:])
    selection_swaps = selection_sort(a[:])
    insertion_sort(a)
    print(" ".join(map(str, a)))                 # @in-kq
    print(bubble_swaps, selection_swaps)


main()
