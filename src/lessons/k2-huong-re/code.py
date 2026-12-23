# K2. Lộ trình: xe đi lần lượt qua P1, P2, ..., Pn. Tại mỗi đỉnh P2..P(n−1) xe rẽ trái (T), rẽ phải (P),
# đi thẳng (S) hay quay đầu (Q)? In số lần rẽ trái, số lần rẽ phải, rồi xâu hướng.
# u = P(i−1)→P(i), v = P(i)→P(i+1). Dấu u×v: dương trái, âm phải. Bằng 0 thì thẳng hàng: u·v > 0 đi thẳng, < 0 quay đầu.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("LOTRINH.INP"):
        sys.stdin = open("LOTRINH.INP", "r")
        sys.stdout = open("LOTRINH.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:2 * n + 1:2]]
    y = [int(v) for v in data[2:2 * n + 2:2]]
    s = []
    trai = phai = 0
    for i in range(1, n - 1):
        ux, uy = x[i] - x[i - 1], y[i] - y[i - 1]  # @vec
        vx, vy = x[i + 1] - x[i], y[i + 1] - y[i]
        c = ux * vy - uy * vx  # @cross
        if c > 0:
            s.append("T")  # @huong
            trai += 1
        elif c < 0:
            s.append("P")
            phai += 1
        elif ux * vx + uy * vy > 0:
            s.append("S")  # @thang
        else:
            s.append("Q")
    print(trai, phai)  # @in
    print("".join(s))


main()
