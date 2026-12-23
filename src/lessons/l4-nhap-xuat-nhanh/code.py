# L4. Đọc nhanh: cho n số nguyên, in tổng và số lớn nhất. Đọc cả khối byte một lần bằng sys.stdin.buffer.read(),
# rồi tự ghép chữ số để thấy rõ từng bước như bản C++. (Trong phòng thi, Python nên dùng read().split() rồi int():
# phần tách và đổi số chạy bằng C nên nhanh hơn vòng lặp Python này.)
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("DOCNHANH.INP"):
        sys.stdin = open("DOCNHANH.INP", "r")
        sys.stdout = open("DOCNHANH.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read()
    size = len(data)
    pos = 0

    def read_int():
        nonlocal pos
        c = data[pos] if pos < size else -1  # @doc-ky-tu
        while c in (32, 10, 13, 9):
            pos += 1  # @bo-trang
            c = data[pos] if pos < size else -1
        neg = False
        if c == 45:  # dấu '-'
            neg = True  # @dau
            pos += 1
            c = data[pos] if pos < size else -1
        x = 0
        while 48 <= c <= 57:
            x = x * 10 + (c - 48)  # @chu-so
            pos += 1
            c = data[pos] if pos < size else -1
        return -x if neg else x  # @xong

    n = read_int()
    total = 0
    mx = None
    for _ in range(n):
        v = read_int()
        total += v  # @cong
        if mx is None or v > mx:
            mx = v
    sys.stdout.write(f"{total}\n{mx}\n")  # @in


main()
