# F3. Hình chữ nhật lớn nhất trong biểu đồ cột. Ngăn xếp giữ chỉ số các cột có chiều cao tăng dần.
# Khi cột i thấp hơn đỉnh, cột đỉnh không thể kéo sang phải nữa: lấy ra và tính hình chữ nhật cao bằng nó,
# trải từ sau cột bên dưới nó trong ngăn xếp tới trước cột i. Cột giả cao 0 ở cuối để lấy hết ra. O(n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("BIEUDO.INP"):
        sys.stdin = open("BIEUDO.INP", "r")
        sys.stdout = open("BIEUDO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1 : n + 1]] + [0]  # h[n] = 0 là cột giả
    st = []
    best = 0
    for i in range(n + 1):
        hi = h[i]
        while st and h[st[-1]] >= hi:
            top = st.pop()
            # cột top kéo được từ sau st[-1] tới i - 1
            width = i - st[-1] - 1 if st else i
            best = max(best, h[top] * width)  # @lay
        st.append(i)  # @day
    print(best)  # @in-kq


main()
