# B4. Sắp xếp vun đống: dựng max-heap ngay trên mảng, rồi lần lượt đưa phần tử lớn nhất về cuối
import os
import sys


def sift_down(a, i, n):
    # Đẩy a[i] xuống cho tới khi không nhỏ hơn con nào (chỉ xét a[0..n))
    while 2 * i + 1 < n:
        c = 2 * i + 1  # con trái
        if c + 1 < n and a[c + 1] > a[c]:
            c += 1                             # @con-lon
        if a[c] <= a[i]:
            break                              # @dung
        a[i], a[c] = a[c], a[i]                # @doi
        i = c


def build_heap(a):
    # Dựng heap từ dưới lên (Floyd): các lá đã là heap, vun từ nút cha cuối cùng về gốc
    n = len(a)
    for i in range(n // 2 - 1, -1, -1):
        sift_down(a, i, n)                     # @xay-dong


def sort_from_heap(a):
    for end in range(len(a) - 1, 0, -1):
        a[0], a[end] = a[end], a[0]            # @lay-max
        sift_down(a, 0, end)                   # @vun-lai


def main():
    # @file-io-begin
    if os.path.exists("VUNDONG.INP"):
        sys.stdin = open("VUNDONG.INP", "r")
        sys.stdout = open("VUNDONG.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    build_heap(a)
    out = [" ".join(map(str, a))]
    sort_from_heap(a)
    out.append(" ".join(map(str, a)))          # @in-kq
    sys.stdout.write("\n".join(out) + "\n")


main()
