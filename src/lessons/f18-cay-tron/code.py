# F18. Điểm thi: đếm số thí sinh có điểm <= k trong các số báo danh từ l đến r. Mảng không đổi.
# Cây trộn (merge sort tree): mỗi nút giữ dãy đã sắp các giá trị trong đoạn nó quản lý (như một bước
# của sắp xếp trộn). Câu hỏi tách [l, r] thành O(log n) nút, mỗi nút tìm nhị phân: O(log^2 n).
# Cây dựng từ dưới lên: lá của phần tử i là size + i - 1, nút k có con 2k và 2k + 1.
import os
import sys
from bisect import bisect_right


def main():
    # @file-io-begin
    if os.path.exists("DIEMTHI.INP"):
        sys.stdin = open("DIEMTHI.INP", "r")
        sys.stdout = open("DIEMTHI.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    size = 1
    while size < n:
        size *= 2
    t = [[] for _ in range(2 * size)]
    for i in range(n):
        t[size + i] = [data[2 + i]]
    # trộn hai dãy con đã sắp thành dãy của cha (sorted nhận ra hai đoạn đã sắp và trộn tuyến tính)
    for k in range(size - 1, 0, -1): t[k] = sorted(t[2 * k] + t[2 * k + 1])  # @dung
    out = []
    p = 2 + n
    for _ in range(q):
        l, r, k = data[p], data[p + 1], data[p + 2]
        p += 3
        cnt = 0
        a, b = size + l - 1, size + r
        while a < b:
            if a & 1: cnt += bisect_right(t[a], k); a += 1  # @lay-trai
            if b & 1: b -= 1; cnt += bisect_right(t[b], k)  # @lay-phai
            a >>= 1
            b >>= 1
        out.append(cnt)  # @hoi
    print("\n".join(map(str, out)))


main()
