# C3. Sinh dãy nhị phân: liệt kê theo thứ tự từ điển các dãy độ dài n không có hai số 1 liền nhau
import os
import sys

out = []


def gen(cur, pos, n):
    # đã điền xong cur[0..pos-1], giờ chọn cur[pos]
    if pos == n:
        out.append("".join(cur))  # @in-day
        return
    cur[pos] = "0"
    gen(cur, pos + 1, n)  # @chon-0
    if pos > 0 and cur[pos - 1] == "1":
        return  # @cat
    cur[pos] = "1"
    gen(cur, pos + 1, n)  # @chon-1


def main():
    # @file-io-begin
    if os.path.exists("NHIPHAN.INP"):
        sys.stdin = open("NHIPHAN.INP", "r")
        sys.stdout = open("NHIPHAN.OUT", "w")
    # @file-io-end
    n = int(sys.stdin.readline())
    gen(["0"] * n, 0, n)
    sys.stdout.write(str(len(out)) + "\n" + "".join(s + "\n" for s in out))  # @in-kq


main()
