# A2. Đổi cơ số: từ cơ số b1 sang thập phân (Horner), rồi sang cơ số b2 (chia lấy dư)
import os
import sys

DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"


# Đọc xâu s ở cơ số b thành số.
def to_decimal(s, b):
    x = 0                                 # @h-khoi-tao
    for c in s:                           # @h-vong
        d = DIGITS.index(c)               # @h-chu-so
        x = x * b + d                     # @h-nhan-cong
    return x                              # @h-tra-ve


# Viết số x ở cơ số b: lấy dư được chữ số hàng đơn vị, chia để bỏ hàng đó đi.
def from_decimal(x, b):
    if x == 0: return "0"                 # @d-so-0
    res = []                              # @d-khoi-tao
    while x > 0:                          # @d-vong
        res.append(DIGITS[x % b])         # @d-lay-du
        x //= b                           # @d-chia
    res.reverse()                         # @d-dao
    return "".join(res)                   # @d-tra-ve


def main():
    # @file-io-begin
    if os.path.exists("DOICOSO.INP"):
        sys.stdin = open("DOICOSO.INP", "r")
        sys.stdout = open("DOICOSO.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        s, b1, b2 = data[1 + 3 * k], int(data[2 + 3 * k]), int(data[3 + 3 * k])
        x = to_decimal(s, b1)             # @main-h
        out.append(from_decimal(x, b2))   # @main-d
    sys.stdout.write("\n".join(out) + "\n")


main()
