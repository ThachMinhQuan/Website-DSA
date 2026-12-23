# A12. Thao tác bit (số nguyên Python không giới hạn bit, ở đây mọi số đều không âm)
import os
import sys


def popcount_manual(x):
    # Đếm bit 1 bằng mẹo x & (x - 1): mỗi lần tắt đúng một bit 1 (bit thấp nhất)
    c = 0
    while x:          # @cnt-vong
        x &= x - 1    # @cnt-xoa
        c += 1
    return c


def main():
    # @file-io-begin
    if os.path.exists("BIT.INP"):
        sys.stdin = open("BIT.INP", "r")
        sys.stdout = open("BIT.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    q = int(data[0])
    pos = 1
    out = []
    for _ in range(q):
        op, a = data[pos], int(data[pos + 1])
        pos += 2
        if op == "cnt":
            ans = popcount_manual(a)
        elif op == "low":
            ans = a & -a                  # @low
        else:
            b = int(data[pos])            # số thứ hai, hoặc chỉ số bit k
            pos += 1
            if op == "and":
                ans = a & b               # @and
            elif op == "or":
                ans = a | b               # @or
            elif op == "xor":
                ans = a ^ b               # @xor
            elif op == "shl":
                ans = a << b              # @shl
            elif op == "shr":
                ans = a >> b              # @shr
            elif op == "get":
                ans = (a >> b) & 1        # @get
            elif op == "set":
                ans = a | (1 << b)        # @set
            elif op == "clr":
                ans = a & ~(1 << b)       # @clr
            else:
                ans = a ^ (1 << b)        # @flip
        out.append(str(ans))              # @in-kq
    sys.stdout.write("\n".join(out) + "\n")


main()
