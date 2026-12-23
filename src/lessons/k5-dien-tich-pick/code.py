# K5. Vườn cây: đa giác đơn n đỉnh nguyên (theo chiều bất kỳ). In diện tích (dạng x hoặc x.5),
# rồi số điểm nguyên trên biên B và số điểm nguyên nằm hẳn bên trong I.
# Shoelace: 2S = |Σ x_i·y_(i+1) − x_(i+1)·y_i|. Biên: mỗi cạnh có gcd(|dx|, |dy|) điểm nguyên (không tính đầu cuối).
# Pick: S = I + B/2 − 1  ⇒  I = (2S − B + 2) / 2.
import os
import sys
from math import gcd


def main():
    # @file-io-begin
    if os.path.exists("VUONCAY.INP"):
        sys.stdin = open("VUONCAY.INP", "r")
        sys.stdout = open("VUONCAY.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:2 * n + 1:2]]
    y = [int(v) for v in data[2:2 * n + 2:2]]
    s2 = 0
    B = 0
    for i in range(n):
        j = (i + 1) % n
        s2 += x[i] * y[j] - x[j] * y[i]  # @canh
        B += gcd(abs(x[j] - x[i]), abs(y[j] - y[i]))  # @bien
    s2 = abs(s2)  # @dien-tich
    I = (s2 - B + 2) // 2  # @pick
    print(f"{s2 // 2}{'.5' if s2 % 2 else ''}")  # @in
    print(B, I)


main()
