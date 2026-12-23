# E19. Giá cổ phiếu n ngày. Mỗi ngày được mua, bán (giữ tối đa một cổ phiếu) hoặc không làm gì;
# bán xong phải nghỉ một ngày mới được mua lại. Lãi lớn nhất?
# Ba trạng thái cuối mỗi ngày: giữ (đang có cổ phiếu), vừa bán (hôm nay bán), rảnh (không có, được mua).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("COPHIEU2.INP"):
        sys.stdin = open("COPHIEU2.INP", "r")
        sys.stdout = open("COPHIEU2.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    NEG = -(1 << 62)  # trước ngày đầu: chưa thể đang giữ hay vừa bán
    hold, sold, rest = NEG, NEG, 0
    for i in range(1, n + 1):
        p = int(data[i])
        nh = max(hold, rest - p)  # @mua
        ns = hold + p  # @ban
        nr = max(rest, sold)  # @nghi
        hold, sold, rest = nh, ns, nr
    print(max(rest, sold))  # @in-kq


main()
