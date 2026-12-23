# E28. Đuổi mục tiêu: camera trên đường ray theo dõi một mục tiêu; phút thứ i mục tiêu ở a[i], camera ở b[i],
# tốn |b[i] − a[i]|. Mỗi phút camera dời tối đa d (|b[i] − b[i−1]| ≤ d), vị trí đầu tuỳ chọn. Cực tiểu tổng chi phí.
# f_i(x) = chi phí nhỏ nhất khi b[i] = x: hàm lồi, tuyến tính từng khúc, độ dốc nguyên.
# Slope trick: chỉ lưu các điểm gãy. Heap trái L (max) giữ điểm gãy phần đi xuống, heap phải R (min) phần đi lên,
# ans = giá trị nhỏ nhất. Dời tối đa d: phần trái lùi d, phần phải tiến d (cộng lười addL, addR).
# Cộng |x − a|: so a với đỉnh hai heap. Mỗi bước O(log n), tổng O(n log n).
import heapq
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("DUOI.INP"):
        sys.stdin = open("DUOI.INP", "r")
        sys.stdout = open("DUOI.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    L = []  # heap max bằng số đối: lưu −(giá trị − addL)
    R = []  # heap min: lưu giá trị − addR
    addL = addR = ans = 0
    for i in range(n):
        a = int(data[2 + i])
        if i > 0:
            addL -= d  # @dich
            addR += d
        lt = -L[0] + addL if L else None
        rt = R[0] + addR if R else None
        if lt is not None and a < lt:
            ans += lt - a  # @trai
            heapq.heappop(L)
            heapq.heappush(R, lt - addR)
            heapq.heappush(L, -(a - addL))
            heapq.heappush(L, -(a - addL))
        elif rt is not None and a > rt:
            ans += a - rt  # @phai
            heapq.heappop(R)
            heapq.heappush(L, -(rt - addL))
            heapq.heappush(R, a - addR)
            heapq.heappush(R, a - addR)
        else:
            heapq.heappush(L, -(a - addL))  # @giua
            heapq.heappush(R, a - addR)
    print(ans)  # @in


main()
