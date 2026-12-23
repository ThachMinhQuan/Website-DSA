# D4. Cái túi phân số: lấy món có giá trị trên khối lượng cao nhất trước, món cuối được cắt
import os
import sys
from math import gcd


def main():
    # @file-io-begin
    if os.path.exists("TUIPHANSO.INP"):
        sys.stdin = open("TUIPHANSO.INP", "r")
        sys.stdout = open("TUIPHANSO.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n, cap = int(data[0]), int(data[1])
    items = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    # v, w <= 10^4 nên hai tỉ lệ khác nhau lệch ít nhất 10^-8: so bằng số thực vẫn chính xác
    items.sort(key=lambda it: it[0] / it[1], reverse=True)  # @sap-xep

    num, den = 0, 1  # đáp án = num / den
    for v, w in items:
        if cap == 0:
            break
        if w <= cap:
            num += v  # @lay-het
            cap -= w
        else:
            num = num * w + v * cap  # @lay-mot-phan
            den = w
            cap = 0
    g = gcd(num, den)
    num, den = num // g, den // g
    print(num if den == 1 else f"{num}/{den}")  # @in-kq


main()
