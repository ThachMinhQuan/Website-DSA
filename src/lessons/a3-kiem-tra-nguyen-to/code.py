# A3. Kiểm tra số nguyên tố bằng cách thử chia đến căn n
import math
import os
import sys


# Trả về ước nhỏ nhất lớn hơn 1 của n (n >= 2). n nguyên tố khi và chỉ khi kết quả bằng n.
def smallest_divisor(n):
    if n % 2 == 0: return 2               # @chan
    # isqrt tính căn nguyên chính xác; vòng for range nhanh hơn while trong Python
    for d in range(3, math.isqrt(n) + 1, 2):  # @vong
        if n % d == 0:                    # @chia
            return d                      # @tim-thay
    return n                              # @nguyen-to


def main():
    # @file-io-begin
    if os.path.exists("NGUYENTO.INP"):
        sys.stdin = open("NGUYENTO.INP", "r")
        sys.stdout = open("NGUYENTO.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        n = int(data[1 + k])
        d = smallest_divisor(n)           # @main
        out.append("YES" if d == n else f"NO {d}")
    sys.stdout.write("\n".join(out) + "\n")


main()
