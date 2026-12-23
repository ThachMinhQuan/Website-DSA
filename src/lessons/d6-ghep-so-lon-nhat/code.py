# D6. Ghép số lớn nhất: x đứng trước y khi xâu x+y lớn hơn y+x
import os
import sys
from functools import cmp_to_key


def before(x, y):
    if x + y > y + x:  # @so-sanh
        return -1
    return 1 if x + y < y + x else 0


def main():
    # @file-io-begin
    if os.path.exists("GHEPSO.INP"):
        sys.stdin = open("GHEPSO.INP", "r")
        sys.stdout = open("GHEPSO.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    n = int(data[0])
    a = data[1 : 1 + n]  # đọc dạng xâu: chỉ cần ghép
    a.sort(key=cmp_to_key(before))
    if a[0] == "0":  # số lớn nhất đứng đầu là 0 thì mọi số đều là 0
        print(0)  # @toan-0
        return
    res = "".join(a)  # @ghep
    print(res)  # @in-kq


main()
