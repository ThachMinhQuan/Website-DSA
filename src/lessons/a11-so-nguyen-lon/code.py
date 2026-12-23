# A11. Số nguyên lớn: cài đặt bằng tay trên danh sách chữ số (không dùng int của Python
# cho số lớn) để thấy rõ thuật toán đặt tính. Chữ số lưu ngược: x[0] là hàng đơn vị.
import os
import sys


def add(a, b):
    x = list(map(int, reversed(a)))
    y = list(map(int, reversed(b)))
    if len(x) < len(y):
        x, y = y, x
    y += [0] * (len(x) - len(y))
    res = []
    carry = 0
    for k in range(len(x)):                    # @cong-vong
        s = x[k] + y[k] + carry                # @cong-tinh
        res.append(s % 10)                     # @cong-ghi
        carry = s // 10                        # @cong-nho
    if carry:
        res.append(carry)
    return "".join(map(str, reversed(res)))   # @cong-dao


def less_than(a, b):
    return (len(a), a) < (len(b), b)           # @so-sanh


def sub(a, b):  # yêu cầu a >= b
    x = list(map(int, reversed(a)))
    y = list(map(int, reversed(b))) + [0] * (len(a) - len(b))
    res = []
    borrow = 0
    for k in range(len(x)):                    # @tru-vong
        d = x[k] - y[k] - borrow               # @tru-tinh
        borrow = 1 if d < 0 else 0             # @tru-muon
        res.append(d + 10 * borrow)            # @tru-ghi
    while len(res) > 1 and res[-1] == 0:       # @tru-xoa0
        res.pop()
    return "".join(map(str, reversed(res)))


def mul(a, b):
    x = list(map(int, reversed(a)))
    y = list(map(int, reversed(b)))
    c = [0] * (len(x) + len(y))  # c[k]: tổng các tích ở hàng 10^k, chưa xử lý nhớ
    for i in range(len(x)):                    # @nhan-vong
        xi = x[i]
        for j in range(len(y)):
            c[i + j] += xi * y[j]              # @nhan-cong
    for k in range(len(c) - 1):                # @nhan-nho
        c[k + 1] += c[k] // 10
        c[k] %= 10
    while len(c) > 1 and c[-1] == 0:           # @nhan-xoa0
        c.pop()
    return "".join(map(str, reversed(c)))


def div_small(a, b):
    q = []
    r = 0
    for ch in a:                               # @chia-vong
        r = r * 10 + ord(ch) - 48              # @chia-ha
        q.append(r // b)                       # @chia-thuong
        r %= b                                 # @chia-du
    s = "".join(map(str, q)).lstrip("0") or "0"  # @chia-xoa0
    return s, r


def main():
    # @file-io-begin
    if os.path.exists("SOLON.INP"):
        sys.stdin = open("SOLON.INP", "r")
        sys.stdout = open("SOLON.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        a, op, b = data[1 + 3 * k], data[2 + 3 * k], data[3 + 3 * k]
        if op == "+":
            out.append(add(a, b))
        elif op == "-":
            out.append("-" + sub(b, a) if less_than(a, b) else sub(a, b))  # @main-tru
        elif op == "*":
            out.append(mul(a, b))
        else:
            quot, rem = div_small(a, int(b))
            out.append(f"{quot} {rem}")
    sys.stdout.write("\n".join(out) + "\n")


main()
