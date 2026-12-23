# B13. Bảng băm tự cài đặt, xử lý va chạm bằng chuỗi móc nối: thêm, xóa, hỏi có hay không
import os
import sys

M = 200003  # số ô: số nguyên tố, cùng cỡ với số thao tác


def main():
    # @file-io-begin
    if os.path.exists("BANGBAM.INP"):
        sys.stdin = open("BANGBAM.INP", "r")
        sys.stdout = open("BANGBAM.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    bucket = [[] for _ in range(M)]  # mỗi ô là một chuỗi các khóa cùng giá trị băm
    out = []
    for k in range(q):
        t, x = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        b = bucket[x % M]  # @bam
        pos = -1
        for i in range(len(b)):
            if b[i] == x:  # @tim
                pos = i
                break
        if t == 1:
            if pos < 0:
                b.append(x)  # @them
        elif t == 2:
            if pos >= 0:
                b[pos] = b[-1]  # @xoa
                b.pop()
        else:
            out.append("1" if pos >= 0 else "0")  # @hoi
    sys.stdout.write("\n".join(out) + ("\n" if out else ""))


main()
