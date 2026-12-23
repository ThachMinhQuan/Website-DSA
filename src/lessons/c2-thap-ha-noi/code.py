# C2. Tháp Hà Nội: chuyển n đĩa từ cọc 1 sang cọc 3, in số bước và từng bước
import os
import sys

out = []  # gom kết quả rồi in một lần cho nhanh


def hanoi(n, src, dst, via):
    # chuyển n đĩa trên cùng từ cọc src sang cọc dst, dùng cọc via làm trung gian
    if n == 0:
        return  # @co-so
    hanoi(n - 1, src, via, dst)  # @don-di
    out.append(f"{src} {dst}")  # @chuyen
    hanoi(n - 1, via, dst, src)  # @don-lai


def main():
    # @file-io-begin
    if os.path.exists("HANOI.INP"):
        sys.stdin = open("HANOI.INP", "r")
        sys.stdout = open("HANOI.OUT", "w")
    # @file-io-end
    n = int(sys.stdin.readline())
    hanoi(n, 1, 3, 2)
    sys.stdout.write(str((1 << n) - 1) + "\n" + "".join(s + "\n" for s in out))  # @in-kq


main()
